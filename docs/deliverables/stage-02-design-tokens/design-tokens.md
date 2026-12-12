# Etapa 02 — Sistema de Design Tokens

**Status:** aprovado pelo usuário; gate aceito em 2026-11-13; acréscimos TC-01 e TC-02 aprovados em 2026-11-14; acréscimo TC-04 aprovado em 2026-12-11; acréscimo TC-05 aprovado em 2026-12-12  
**Versão:** 1.3  
**Etapa:** 02 — Design Tokens  
**Aprovador do gate:** usuário, proprietário do projeto

> Os valores e regras desta versão foram aprovados pelo usuário no gate visual estratégico da Etapa 02. As referências do projeto orientam a proposta, mas não equivalem a referências visuais fornecidas pelo usuário. O documento especifica tokens; não cria CSS, fontes locais, componentes ou arquivos de aplicação.

## 1. Objetivo

Definir uma linguagem visual contida, editorial e arquitetônica para a landing page do Studio Arch. O sistema deve sustentar fotografias de projetos, leitura confortável e hierarquia clara, com pouca ornamentação. Motion e 3D usam os tokens sem se tornarem o foco do conteúdo.

## 2. Base da proposta

### 2.1 Referências registradas no projeto

- Direção: minimalista, editorial e cinematográfica; “Apple × Aesop × Studio MK27”.
- Referências de marca e arquitetura: Studio MK27, Norm Architects, Foster + Partners, Bernardes Arquitetura e Pitsou Kedem.
- Referências digitais: Active Theory, Locomotive, Resn, Basic Agency, B-Reel e Instrument.
- Princípios: espaço negativo, simplicidade, clareza, performance e conteúdo acima de animação.
- Público principal: clientes residenciais de alto padrão.

Fontes: [Contexto Mestre, seções 4, 6, 7 e 20](../../PROJECT%20MASTER%20CONTEXT.md); [ADR-011](../../adr/ADR-011-experiencia-premium-minimalista.md); [ADR-015](../../adr/ADR-015-arquitetura-do-design-system.md).

### 2.2 Limites da evidência

O workspace não contém moodboard, logotipo, fotografias de projetos, manual de marca ou referências visuais fornecidas pelo usuário. Por isso, paleta, fontes e medidas foram derivadas da direção escrita. Essa limitação estava registrada durante a avaliação e foi aceita no gate G2; materiais reais podem orientar refinamentos futuros.

### 2.3 Princípios aplicados

1. Fundo quente e neutros minerais como base para fotografia de arquitetura.
2. Uma cor escura para texto e uma cor terrosa de acento; acentos não competem com imagens.
3. Tipografia serifada restrita a títulos editoriais; sans-serif para leitura, navegação e interface.
4. Grade e espaçamento amplos, com alinhamentos consistentes e poucas superfícies decorativas.
5. Cantos quase retos e sombras raras; profundidade vem da composição e da fotografia.
6. Motion curto por padrão, com transições mais longas reservadas a narrativas justificadas e suporte a reduced motion.

## 3. Estado das decisões

| ID | Área | Proposta nesta versão | Estado |
|---|---|---|---|
| T02-01 | Paleta | Neutros quentes, carvão, argila escura e verde mineral discreto | Aprovada pelo usuário no gate G2 |
| T02-02 | Tipografia | Source Serif 4 para títulos editoriais; Source Sans 3 para interface e texto | Aprovada pelo usuário no gate G2 |
| T02-03 | Espaçamento e grade | Base de 4 px, conteúdo limitado e grade responsiva | Aprovada pelo usuário no gate G2 |
| T02-04 | Radius e shadows | Cantos pequenos; sombras mínimas e opcionais | Aprovada pelo usuário no gate G2 |
| T02-05 | Z-index | Camadas semânticas simples e documentadas | Aprovada pelo usuário no gate G2 |
| T02-06 | Breakpoints | Mobile-first, definidos por necessidade do layout | Aprovada pelo usuário no gate G2 |
| T02-07 | Motion tokens | Escala curta, easing contido e redução respeitada | Aprovada pelo usuário no gate G2 |

## 4. Arquitetura dos tokens

Manter a direção aprovada na Etapa 01 e no ADR-015:

1. **Primitivos:** valores concretos e neutros de contexto, como `color.neutral.900` ou `space.4`.
2. **Semânticos:** função de interface, como `color.text.primary` e `color.surface.canvas`; apontam para primitivos.
3. **De componente:** aplicação local quando necessário, como `button.primary.background`; apontam para semânticos.

O fluxo é unidirecional: componente → semântico → primitivo. Componentes e features consomem tokens semânticos ou de componente, nunca primitivos diretamente. CSS será a fonte única dos valores; a ponte tipada de `lib/design-tokens/` será definida na implementação da Etapa 07.

Esta etapa entrega a especificação neste Markdown. Não cria `src/`, variáveis CSS ou configuração executável. A materialização em CSS fica para a Etapa 07, conforme a governança do projeto.

## 5. Paleta aprovada

### 5.1 Primitivos

| Token | Valor proposto | Uso de referência |
|---|---|---|
| `color.neutral.0` | `#FFFFFF` | Branco puro; uso pontual |
| `color.neutral.50` | `#F7F6F2` | Fundo claro principal |
| `color.neutral.100` | `#EEECE6` | Fundo alternativo e separação suave |
| `color.neutral.200` | `#D9D6CE` | Bordas e divisores |
| `color.neutral.400` | `#A6A39A` | Elementos inativos e detalhe decorativo |
| `color.neutral.600` | `#6B6962` | Texto secundário |
| `color.neutral.800` | `#33332F` | Texto forte e superfícies escuras |
| `color.neutral.900` | `#22221F` | Texto principal e fundo escuro |
| `color.earth.700` | `#70503D` | Acento terroso, links e foco sobre fundo claro |
| `color.mineral.700` | `#46564A` | Acento secundário, uso raro |
| `color.feedback.success` | `#365B45` | Estado positivo |
| `color.feedback.warning` | `#79521F` | Aviso |
| `color.feedback.danger` | `#8C3D34` | Erro e ação destrutiva |

### 5.2 Semânticos

| Token | Referência ao primitivo | Aplicação proposta |
|---|---|---|
| `color.surface.canvas` | `neutral.50` | Fundo padrão da página |
| `color.surface.raised` | `neutral.0` | Superfície que precisa se distinguir do canvas |
| `color.surface.subtle` | `neutral.100` | Seções alternadas e áreas de apoio |
| `color.surface.inverse` | `neutral.900` | Blocos escuros pontuais |
| `color.text.primary` | `neutral.900` | Títulos e corpo principal |
| `color.text.secondary` | `neutral.600` | Texto auxiliar com contraste suficiente |
| `color.text.inverse` | `neutral.50` | Texto em superfície escura |
| `color.border.subtle` | `neutral.200` | Divisores não interativos |
| `color.border.strong` | `neutral.600` | Limites de controles e elementos ativos |
| `color.action.primary` | `earth.700` | Links e ação primária sobre fundo claro |
| `color.action.secondary` | `mineral.700` | Ação secundária ou detalhe de marca |
| `color.focus.ring` | `earth.700` | Indicador de foco visível |
| `color.focus.ring-inverse` | `neutral.50` | Foco visível sobre `color.surface.inverse` (14,75:1). Acréscimo TC-01, aprovado em 2026-11-14 |
| `color.status.success` | `feedback.success` | Mensagem de sucesso |
| `color.status.warning` | `feedback.warning` | Mensagem de atenção |
| `color.status.danger` | `feedback.danger` | Mensagem de erro |

### 5.3 Regras de uso e contraste

- Não usar `neutral.400` como texto pequeno sobre fundo claro. Reservar para decoração ou controles inativos acompanhados de outro sinal de estado.
- Texto normal deve atingir contraste mínimo WCAG AA de 4,5:1; texto grande e componentes gráficos essenciais, 3:1. Cor nunca é o único indicador de estado.
- A combinação proposta de texto secundário `#6B6962` sobre canvas `#F7F6F2` e ação/foco `#70503D` sobre canvas foi conferida por cálculo e supera 4,5:1. Revalidar os pares finais ao alterar qualquer cor.
- Em fotografia, usar composição, scrim ou superfície opaca para garantir legibilidade; não presumir contraste da imagem.
- `earth.700` e `mineral.700` não devem virar cores de preenchimento extensas sem revisão de contraste para o texto aplicado.

## 6. Tipografia aprovada

### 6.1 Famílias

| Papel | Família proposta | Alternativa de sistema |
|---|---|---|
| `font.family.display` | Source Serif 4 | Georgia, `serif` |
| `font.family.sans` | Source Sans 3 | Arial, Helvetica, `sans-serif` |
| `font.family.mono` | Sistema monospace | `ui-monospace`, monospace |

Source Serif 4 e Source Sans 3 foram aprovadas como famílias complementares. Ambas têm licença SIL Open Font License; a hospedagem local e a integração ficam para a Etapa 07. Fontes: [metadados oficiais do Source Serif 4](https://github.com/google/fonts/blob/main/ofl/sourceserif4/METADATA.pb) e [repositório oficial do Source Sans](https://github.com/adobe-fonts/source-sans).

### 6.2 Escala de texto

Valores em `rem`, considerando base de 16 px. Tamanhos de títulos são limites iniciais; devem ser avaliados em conteúdo real e telas pequenas.

| Token | Tamanho proposto | Entrelinha | Peso | Uso |
|---|---:|---:|---:|---|
| `type.display.xl` | `clamp(3.5rem, 8vw, 7rem)` | 0.98 | 400 | Título de abertura, poucas palavras |
| `type.display.lg` | `clamp(3rem, 6vw, 5.5rem)` | 1.02 | 400 | Títulos de seção de alto impacto |
| `type.heading.xl` | `clamp(2.25rem, 4vw, 4rem)` | 1.08 | 400 | Título de página |
| `type.heading.lg` | `clamp(1.75rem, 3vw, 2.75rem)` | 1.12 | 400 | Título de seção |
| `type.heading.md` | `1.5rem` | 1.2 | 500 | Subtítulo e agrupamento |
| `type.body.lg` | `1.25rem` | 1.55 | 400 | Introdução e texto destacado |
| `type.body.md` | `1rem` | 1.6 | 400 | Texto corrido padrão |
| `type.body.sm` | `0.875rem` | 1.5 | 400 | Legenda e metadado; nunca para conteúdo essencial extenso |
| `type.label.md` | `0.8125rem` | 1.3 | 600 | Rótulos curtos e navegação auxiliar |

### 6.3 Regras tipográficas

- Serif apenas em títulos editoriais e momentos de marca; sans-serif em navegação, controles, textos longos e dados.
- Não usar caixa alta com tracking largo em parágrafos. Reservar tracking para rótulos curtos.
- Comprimento de linha do texto corrido: alvo de 55–75 caracteres; ajustar por idioma e largura real.
- Texto essencial não fica abaixo de `0.875rem`; respeitar zoom e preferências de tamanho do usuário.
- A hierarquia semântica de headings não é definida apenas pelo tamanho visual.

## 7. Espaçamento, layout e grid

### 7.1 Escala primitiva

Base de 4 px (`0.25rem`), com saltos maiores para preservar espaço negativo sem produzir medidas arbitrárias.

| Token | Valor | Token | Valor |
|---|---:|---|---:|
| `space.0` | `0` | `space.8` | `2rem` |
| `space.1` | `0.25rem` | `space.10` | `2.5rem` |
| `space.2` | `0.5rem` | `space.12` | `3rem` |
| `space.3` | `0.75rem` | `space.16` | `4rem` |
| `space.4` | `1rem` | `space.20` | `5rem` |
| `space.5` | `1.25rem` | `space.24` | `6rem` |
| `space.6` | `1.5rem` | `space.32` | `8rem` |

### 7.2 Tokens semânticos de layout

| Token | Valor proposto | Uso |
|---|---:|---|
| `layout.page-gutter` | `clamp(1.25rem, 5vw, 5rem)` | Margem lateral da página |
| `layout.content-max` | `90rem` | Largura máxima do canvas de conteúdo |
| `layout.reading-max` | `42rem` | Texto corrido e páginas editoriais |
| `layout.section-space` | `clamp(5rem, 12vw, 12rem)` | Distância entre seções de narrativa |
| `layout.grid.columns.mobile` | `4` | Composição em telas pequenas |
| `layout.grid.columns.tablet` | `8` | Composição intermediária |
| `layout.grid.columns.desktop` | `12` | Composição ampla |
| `layout.grid.gap` | `clamp(1rem, 2vw, 2rem)` | Intervalo entre colunas |

A grade orienta alinhamento e composição, sem obrigar cada seção a usar módulos visíveis. Imagens podem ocupar colunas assimétricas; texto corrido permanece em largura confortável.

## 8. Radius e shadows

### 8.1 Radius

| Token | Valor | Uso |
|---|---:|---|
| `radius.none` | `0` | Imagens, seções e layout editorial |
| `radius.xs` | `0.125rem` | Foco e controles discretos |
| `radius.sm` | `0.25rem` | Campos e botões |
| `radius.md` | `0.5rem` | Exceções justificadas em controles |
| `radius.full` | `9999px` | Indicador circular ou avatar, se necessário |

Evitar cartões com grandes raios como padrão. Um raio maior exige justificativa de interação ou conteúdo.

### 8.2 Shadows

| Token | Valor proposto | Uso |
|---|---|---|
| `shadow.none` | `none` | Padrão para layout e superfícies editoriais |
| `shadow.subtle` | `0 1px 2px rgb(34 34 31 / 8%)` | Controle elevado em fundo complexo |
| `shadow.overlay` | `0 12px 32px rgb(34 34 31 / 16%)` | Popover ou menu sobreposto |

Sombras não substituem bordas, contraste ou foco. Não aplicar sombra a toda imagem ou seção.

### 8.3 Bordas e anel de foco (acréscimo TC-02, aprovado em 2026-11-14)

| Token | Valor | Uso |
|---|---:|---|
| `border.width.default` | `1px` | Bordas de controles e divisores |
| `focus.ring.width` | `2px` | Espessura do contorno de foco |
| `focus.ring.offset` | `2px` | Afastamento entre o contorno de foco e o controle |

Os valores literais ficam no nível primitivo, como exige o ADR-015; os nomes acima são os semânticos consumidos pelos componentes. O nome dos primitivos correspondentes é definido na materialização em CSS (Etapa 07), sem alterar os valores.

## 9. Z-index

Escala semântica com intervalos para extensões; a camada de 3D decorativa deve permanecer atrás do conteúdo interativo.

| Token | Valor | Camada |
|---|---:|---|
| `z.base` | `0` | Fluxo normal e cena decorativa de fundo |
| `z.content` | `1` | Conteúdo que precisa passar sobre fundo visual |
| `z.sticky` | `10` | Elementos sticky locais |
| `z.header` | `20` | Cabeçalho persistente |
| `z.menu` | `30` | Navegação aberta |
| `z.scrim` | `40` | Fundo de modal/menu modal |
| `z.dialog` | `50` | Diálogo e lightbox |
| `z.toast` | `60` | Notificação temporária |
| `z.system` | `100` | Apenas superfícies críticas do sistema |

Não criar novos valores ad hoc. Elementos interativos devem receber uma camada coerente; canvas 3D decorativo não pode capturar foco nem ponteiro quando não houver interação aprovada.

## 10. Breakpoints

Mobile-first; os pontos de quebra são limites de composição, não categorias de dispositivo.

| Token | Valor proposto | Intenção |
|---|---:|---|
| `breakpoint.sm` | `40rem` / `640px` | Layout compacto com mais espaço horizontal |
| `breakpoint.md` | `48rem` / `768px` | Composição tablet e navegação adaptada |
| `breakpoint.lg` | `64rem` / `1024px` | Grade ampla e composição editorial |
| `breakpoint.xl` | `80rem` / `1280px` | Canvas amplo limitado por `layout.content-max` |
| `breakpoint.2xl` | `96rem` / `1536px` | Refinamento de escala para telas muito largas |

Validar os pontos com conteúdo e imagens reais. Se a composição quebrar, ajustar ao conteúdo, sem criar um breakpoint por dispositivo específico.

## 11. Motion tokens

### 11.1 Duração e easing

| Token | Valor | Uso |
|---|---:|---|
| `motion.duration.instant` | `100ms` | Feedback direto de controle |
| `motion.duration.fast` | `180ms` | Hover, foco e mudança de estado simples |
| `motion.duration.normal` | `320ms` | Transição de interface comum |
| `motion.duration.slow` | `600ms` | Entrada de conteúdo não essencial |
| `motion.duration.narrative` | `900ms` | Transição narrativa pontual, validada por UX |
| `motion.ease.standard` | `cubic-bezier(0.2, 0, 0, 1)` | Transição geral |
| `motion.ease.enter` | `cubic-bezier(0.16, 1, 0.3, 1)` | Entrada com desaceleração |
| `motion.ease.exit` | `cubic-bezier(0.4, 0, 1, 1)` | Saída sem overshoot |
| `motion.distance.subtle` | `0.5rem` | Deslocamento máximo padrão de reveal |

Valores longos são exceção: a duração de 900 ms não se aplica a cada elemento ou interação. Sem overshoot, bounce ou movimento contínuo sem função narrativa.

### 11.2 Reduced motion

- Respeitar a preferência do sistema em todas as camadas, usando a detecção prevista em `lib/accessibility/`.
- Em reduced motion, remover deslocamentos, parallax, pinning e movimento decorativo; apresentar o estado final sem atraso perceptível.
- Não ocultar conteúdo até uma animação acontecer. A página deve permanecer completa se motion/GSAP/3D estiver indisponível.
- Durações para mudanças de estado necessárias podem ser reduzidas para `0ms` ou removidas; manter feedback visual acessível por cor, borda ou estado.
- O comportamento de cada feature continua sob responsabilidade de UX/Motion dentro das fronteiras aprovadas na Etapa 01.

## 12. Regras de composição de tokens

- Tokens semânticos referenciam primitivos; tokens de componente referenciam semânticos. Não duplicar valores com nomes diferentes.
- Componentes compartilhados usam tokens semânticos e de componente, sem conhecer a feature consumidora.
- Tokens de motion e cores consumidos por `motion/` e `three/` devem passar pela ponte tipada prevista em `lib/design-tokens/` quando implementada.
- Valores responsivos de layout são tokens semânticos; não criar variações por componente sem necessidade comprovada.
- Alterações da proposta devem registrar o token afetado, motivação, combinação de contraste e aprovação pendente ou obtida.

## 13. Verificação do entregável

| Critério | Resultado nesta versão |
|---|---|
| Categorias do escopo da Etapa 02 cobertas | Sim |
| Hierarquia primitivo → semântico → componente preservada | Sim, como contrato documental |
| Nomes e valores definidos como especificação, sem implementação CSS | Sim |
| Pares de texto/fundo propostos checados para contraste AA | Sim, para combinações descritas na seção 5.3 |
| Revisão visual com moodboard/fotografias reais | Pendente: esses materiais não estão no workspace |
| Aceite visual estratégico do usuário | Aprovado em 2026-11-13 (G2) |
| CSS, fontes locais, componentes ou aplicação criados | Não; pertencem à Etapa 07 |

## 14. Pontos apresentados ao aprovador

Os pontos abaixo foram apresentados para validação visual estratégica e aprovados pelo usuário em conjunto, sem ajustes solicitados:

1. Se a paleta de neutros quentes, argila e verde mineral representa a marca.
2. Se o par Source Serif 4 + Source Sans 3 corresponde ao tom desejado, ou se deve permanecer uma única família.
3. Se as escalas de título, largura, grade e espaçamento funcionam com a narrativa e com as imagens reais.
4. Se o uso contido de radius, shadows, cor de acento e motion corresponde à experiência pretendida.
5. Se as ressalvas sobre 3D, foco e reduced motion atendem aos critérios de acessibilidade do projeto.

## 15. Registro do aceite do gate

**Estado: ACEITO em 2026-11-13.** A Etapa 02 está concluída e a Etapa 03 está liberada.

| Campo | Valor |
|---|---|
| Aprovador | Usuário, proprietário do projeto |
| Data | 2026-11-13 |
| Resultado | ACEITO; todos os itens desta proposta aprovados, sem ajustes solicitados |
| Escopo | Tokens T02-01 a T02-07 e regras documentadas nas seções 4 a 13 |
| Limite | A aprovação especifica o sistema visual; não autoriza a implementação CSS, que permanece na Etapa 07 |

## 16. Acréscimos ao baseline G2

Acréscimos aprovados pelo usuário depois do gate G2, a partir de lacunas encontradas na Etapa 03. Não alteram nenhum token existente nem o registro da seção 15.

| ID | Data | Acréscimo | Seção | Origem |
|---|---|---|---|---|
| TC-01 | 2026-11-14 | `color.focus.ring-inverse` → `neutral.50` | 5.2 | `color.focus.ring` reprova sobre `color.surface.inverse` (2,21:1; WCAG 1.4.11) |
| TC-02 | 2026-11-14 | `border.width.default` = `1px`; `focus.ring.width` = `2px`; `focus.ring.offset` = `2px` | 8.3 | Faltavam tokens de largura de borda e de anel de foco |
| TC-04 | 2026-12-11 | Pilha de fallback de `font.family.display` passa a ser: fonte substituta ajustada (Times New Roman), Georgia, `serif` | 6.1 | Evitar CLS na troca da fonte (Etapa 07, Incremento 07.1). A seção 6.1 não é reescrita; `font.family.sans` continua com Arial ajustada, já na pilha aprovada |
| TC-05 | 2026-12-12 | Semântico `text.decoration.thickness-emphasis` → primitivo de traço de `2px` já existente (o mesmo de `focus.ring.width`), sem valor literal novo; uso: sublinhado mais evidente do `Link inline` no hover | 8.3 | O `design-system.md` (seção 5.2) pede sublinhado mais evidente no hover do `Link inline` e não havia token de espessura de sublinhado (Etapa 07, Incremento 07.2). A seção 8.3 não é reescrita |

TC-03 (token de scrim) foi adiado para a Etapa 04 e não faz parte do baseline. Registro: `claude/governance/APPROVED_DECISIONS.md`; proposta original em [`design-system.md`](../stage-03-design-system/design-system.md), seção 11.2.
