# Etapa 05 — Motion Architecture

## 1. Status, versão, escopo e fontes

**Status:** aprovado pelo usuário; gate "Experiência aprovada" aceito em 2026-12-04 (registro G5)  
**Versão:** 1.0  
**Data:** 2026-12-04  
**Etapa:** 05 — Motion Architecture, liberada pelo aceite G4 de 2026-11-30  
**Gate:** Experiência aprovada  
**Aprovador do gate:** usuário, proprietário do projeto  
**Autor:** Motion Experience Agent (`docs/agents/03-motion-experience-agent.md`), coordenado pelo Project Orchestrator (`docs/agents/00-project-orchestrator.md`)

### Escopo

Especificação do motion da página principal, da página de projeto e do cabeçalho: intenção, gatilho, sequência, estados, comportamento sem JavaScript, sob reduced motion, em telas pequenas e por teclado, organização por camada, carregamento sob demanda do GSAP (R-4) e posição sobre a R-5.

Fora do escopo: código, CSS, nomes de funções, hooks, props, APIs e configuração (Etapa 07); cenas, câmeras, materiais e iluminação 3D (Etapa 06); medição real de performance (Etapa 08). Nenhuma decisão aprovada (ADR-001 a ADR-015, `design-tokens.md` 1.1, `design-system.md` 1.1, `ux-architecture.md` 1.0, decisões D, UX04 e AG) é alterada por este documento.

### Convenções deste documento

- "Reveal" = passagem de um elemento do estado inicial ao estado final quando ele entra na tela.
- "Estado final" = o elemento como ele é no HTML: visível, no lugar, legível.
- Todo valor de duração, easing e distância é um token de `design-tokens.md`, seção 11.1, citado pelo nome.
- "Escalonamento" = intervalo entre o início de elementos de um mesmo grupo.

### Fontes

- `docs/PROJECT MASTER CONTEXT.md`: seções 06, 07, 09, 18, 21, 22 e 25.
- `docs/PROJECT ROADMAP.md`: Etapa 05 (objetivos e gate) e nota AG-02b da Etapa 06.
- `docs/adr/`: ADR-006, ADR-008, ADR-010, ADR-011, ADR-015.
- `docs/deliverables/stage-01-architecture/architecture-base.md`: seções 4.2, 4.3, 4.5, 5.4; ressalvas R-4 e R-5 (seção 9.3).
- `docs/deliverables/stage-02-design-tokens/design-tokens.md` 1.1: seções 5.2, 8.3, 9 e 11.
- `docs/deliverables/stage-03-design-system/design-system.md` 1.1: seções 3, 6, 7.5 e 14.
- `docs/deliverables/stage-04-ux-architecture/ux-architecture.md` 1.0: seções 6, 7 e 14.
- `claude/governance/APPROVED_DECISIONS.md`: G4, UX04-01, UX04-05, UX04-06, UX04-11, UX04-12, UX04-13, D4, D15, D16, D17, AG-01.

### Respostas de briefing do usuário (2026-12-04)

Respostas explícitas às perguntas da Fase 1. Definem a direção desta proposta; não são o aceite do gate.

| # | Tema | Resposta do usuário |
|---|---|---|
| a | Intensidade | Perceptível só nos momentos narrativos; o resto quase imperceptível; deslocamento máximo `motion.distance.subtle` (0.5rem). `motion.duration.narrative` (900 ms) só na transição Projects → página de projeto |
| b | Cabeçalho | Sempre visível, com estado compacto ou discreto por transição CSS de estado; nunca some, nunca cobre âncora nem foco; a mudança de estado não causa deslocamento de layout |
| c | Projects → página de projeto | Simplificar: continuidade só da imagem de capa; sem animação na volta (rolagem restaurada); corte seco como alternativa. Técnica (incluindo View Transitions API) como proposta MO05, sem biblioteca nova |
| d | Pinning | Não usado na v1. A seção 22 do contexto mestre lista aplicações possíveis do GSAP, não obrigatórias; não há divergência nem proposta de mudança no contexto mestre |
| e | Hero — chegada | H1 e imagem principal estáticos desde o primeiro quadro. Elementos secundários podem entrar com `motion.duration.slow` (600 ms), só com CSS, sem GSAP, respeitando reduced motion e sem esconder nada sem JavaScript. A primeira tela não depende do GSAP (base da R-4) |
| f | Method em 3D | Opção mantida para a Etapa 06, baixa prioridade, condicionada à R-5 |
| g | Telas pequenas e toque | Motion reduzido: só reveals de opacidade, sem transição entre páginas |
| 8 | Tokens novos | Nenhum. Escalonamento, se houver, usa um token de duração existente (por exemplo `motion.duration.instant`); caso contrário, sem escalonamento |
| 9 | Rolagem suave | Descartada, sem proposta de ADR |

## 2. Princípios e limites

Valem para todo o motion do site.

1. **Motion segue a narrativa e nunca é decoração** (contexto mestre, seções 06 e 21; ADR-011). Cada animação responde a um gancho da `ux-architecture.md`, seção 14. Sem gancho, sem animação.
2. **Subtle First** (contexto mestre, seção 21; resposta a). Fora dos momentos narrativos, o motion é quase imperceptível.
3. **Somente tokens** (`design-tokens.md`, seção 11.1). Durações: `instant`, `fast`, `normal`, `slow`, `narrative`. Easings: `standard`, `enter`, `exit`. Distância: `motion.distance.subtle`, que é o máximo. Nenhum valor novo (resposta 8). Sem overshoot, bounce ou movimento contínuo (seção 11.1).
4. **`motion.duration.narrative` é exclusivo da transição Projects → página de projeto** (resposta a).
5. **Conteúdo nunca espera animação** (`design-tokens.md`, seção 11.2; `design-system.md`, seção 7.5). O HTML entregue pelo servidor já está no estado final. Um reveal só "arma" o estado inicial de elementos que ainda estão **fora da tela**, depois que a camada de motion carregou. O que já está na tela ou acima dela nunca é escondido. Se o GSAP não carregar, tudo continua visível.
6. **Nada atrasa o H1 nem a imagem principal** (UX §14; resposta e). Ambos são estáticos desde o primeiro quadro, em todas as páginas. Única exceção: na navegação a partir de Projects (G-05), a imagem de capa da página de projeto se move até sua posição, visível durante todo o percurso; em acesso direto, ela é estática.
7. **Sem rolagem sequestrada** (UX §14; contexto mestre, seção 09: "scroll confuso"). Sem pinning na v1 (resposta d), sem rolagem suave (resposta 9), sem animação ligada ao progresso da rolagem que segure o conteúdo. A velocidade e a posição da rolagem pertencem ao usuário.
8. **Reveal acontece uma vez.** Ao rolar de volta, o elemento continua no estado final; não há animação de saída.
9. **Reduced motion** (`design-tokens.md`, seção 11.2; D15): sem deslocamento, parallax ou pinning; estado final sem atraso perceptível; mudanças de estado necessárias com duração `0ms`. A preferência é detectada em `lib/accessibility/`.
10. **Telas pequenas e toque** (resposta g): só reveals de opacidade, sem deslocamento e sem transição entre páginas.
11. **Componentes compartilhados sem GSAP e sem animação narrativa** (D16; ADR-008). Neles, só transições CSS de estado com tokens. Toda animação narrativa vive na feature.
12. **Nenhum texto sobre fotografia** (UX04-12). Nenhuma animação sobrepõe texto a imagem, nem durante a transição.
13. **Ordem das seções, conteúdo e superfícies não mudam** (UX04-01, UX04-11).
14. **Stack:** GSAP + ScrollTrigger (ADR-006). Único recurso nativo do navegador adotado: View Transitions API em G-05, sem dependência nova (MO05-01, aprovada com condição; seção 12).

## 3. Inventário de ganchos

Todos os ganchos de `ux-architecture.md`, seção 14.

| # | Momento (UX §14) | Etapa | Decisão (MO05 aprovadas em 2026-12-04) | Motivo |
|---|---|---|---|---|
| G-01 | Hero — chegada | 05 | **Ajustar** | H1 e imagem estáticos (resposta e); só a frase de posicionamento e o link "Ver projetos" entram, por CSS, sem GSAP. Remove o risco de atrasar o H1 ou a imagem |
| G-02 | Hero — presença espacial | 06 | **Fora desta etapa** | Gancho da Etapa 06. Esta etapa registra só a posição sobre R-5 (seção 11) |
| G-03 | Manifesto | 05 | **Ajustar** | Leitura "frase a frase" descartada: fragmentaria o texto e prenderia a leitura à rolagem. O ritmo de pausa vem da superfície `inverse` e do espaço; o texto entra como bloco único, inteiro (MO05-05) |
| G-04 | Projects — entrada das imagens | 05 | **Adotar** | Reveal de cada composição de projeto na entrada da tela, curto, uma vez; a lista continua varrível na velocidade do usuário |
| G-05 | Projects → página de projeto | 05 | **Ajustar (simplificar)** | Continuidade só da imagem de capa; sem animação na volta; corte seco como alternativa (resposta c; MO05-01) |
| G-06 | Página de projeto — sequência | 05 | **Ajustar** | Só as imagens da sequência têm reveal; abertura, ficha técnica e texto ficam estáticos, para quem busca a ficha |
| G-07 | Method (motion) | 05 | **Adotar** | Etapas reveladas em ordem, com escalonamento, por um único gatilho na entrada da lista; nenhuma etapa fica oculta até o fim da rolagem (MO05-06) |
| G-08 | Method (3D opcional) | 06 | **Manter como opção da Etapa 06** | Resposta f: baixa prioridade, condicionada à R-5 |
| G-09 | Cabeçalho persistente | 05 | **Ajustar** | Sempre visível; estado "discreto" por transição CSS de estado, sem mudar altura (resposta b; MO05-02, MO05-03) |
| G-10 | Studio e Contact | — | **Manter sem motion narrativo** | UX §14. Só feedback de estado (seção 7) |

## 4. Especificação por gancho adotado

### 4.1 G-01 — Hero: chegada

| Item | Especificação |
|---|---|
| Intenção | Conduzir o olhar do nome para a obra sem atrasar nenhum dos dois |
| Gatilho | Primeira renderização da página. Não depende de JavaScript, de rolagem nem do GSAP |
| Elementos com motion | 1. frase de posicionamento (parágrafo); 2. link "Ver projetos", se existir |
| Elementos estáticos | H1 (nome e descritor) e imagem principal: visíveis e no lugar desde o primeiro quadro, sem nenhuma animação |
| Sequência | Frase: opacidade e deslocamento vertical de `motion.distance.subtle` até a posição final, `motion.duration.slow`, `motion.ease.enter`. Link: o mesmo, iniciando `motion.duration.instant` depois da frase |
| Estado inicial | Frase e link transparentes e deslocados em `motion.distance.subtle`, somente durante a animação, que começa no primeiro quadro. Essa entrada não conta como "conteúdo oculto à espera de animação" (MO05-04, aprovada) |
| Condição (MO05-04) | Se a medição da Etapa 08 mostrar impacto da entrada da frase no LCP, vale a alternativa, sem nova decisão: entrada só por deslocamento, sem opacidade (frase e link sempre visíveis) |
| Estado final | Como no HTML |
| Sem JavaScript / sem GSAP | Idêntico: a entrada é só CSS e não depende de script. Se o CSS não carregar, tudo aparece no estado final |
| Reduced motion | Sem animação: frase e link no estado final desde o primeiro quadro |
| Telas pequenas e toque | Só opacidade, sem deslocamento; mesma duração e easing |
| Teclado e foco | O link "Ver projetos" é focável desde o início. Se receber foco durante a entrada, aparece imediatamente no estado final e o anel de foco fica visível |
| Risco | Primeira impressão de "efeito"; frase considerada candidata de maior conteúdo pintado |
| Mitigação | Só dois elementos secundários, 600 ms, deslocamento mínimo; a imagem principal e o H1 continuam sendo os primeiros elementos pintados. Medição na Etapa 08 |

### 4.2 G-03 — Manifesto

| Item | Especificação |
|---|---|
| Intenção | Pausa de leitura entre a promessa e a prova |
| Gatilho | Entrada do bloco de texto na tela, uma vez |
| Sequência | Título (H2) e texto entram juntos, como um único bloco: opacidade e deslocamento de `motion.distance.subtle`, `motion.duration.slow`, `motion.ease.enter`. Sem escalonamento por frase ou parágrafo (MO05-05) |
| Estado inicial | Só se o bloco ainda estiver fora da tela quando a camada de motion carregar (princípio 5); caso contrário, nenhuma animação |
| Estado final | Texto inteiro legível, de uma vez |
| Sem JavaScript / sem GSAP | Texto visível no estado final |
| Reduced motion | Sem animação |
| Telas pequenas e toque | Só opacidade |
| Teclado e foco | A seção não tem elementos focáveis (UX §6.2). Se o heading receber foco por âncora, o bloco aparece no estado final |
| Risco | Texto fragmentado; leitura presa à rolagem |
| Mitigação | Bloco único, gatilho único, sem pinning nem progresso de rolagem |

### 4.3 G-04 — Projects: entrada das imagens

| Item | Especificação |
|---|---|
| Intenção | Revelar escala e proporção de cada obra à medida que ela entra |
| Gatilho | Entrada de cada composição de projeto (imagem + título + metadados) na tela, uma vez por composição |
| Sequência | 1. imagem: opacidade e deslocamento de `motion.distance.subtle`, `motion.duration.slow`, `motion.ease.enter`; 2. título e metadados: o mesmo, iniciando `motion.duration.instant` depois da imagem. A escala e a proporção vêm da própria composição na grade, que não muda durante a animação |
| Estado inicial | Só para composições ainda fora da tela (princípio 5). A área da imagem mantém a proporção reservada: nada muda de tamanho |
| Estado final | Como no HTML |
| Sem JavaScript / sem GSAP | Lista completa e visível |
| Reduced motion | Sem animação |
| Telas pequenas e toque | Só opacidade; imagem e texto juntos, sem escalonamento |
| Teclado e foco | Cada link de projeto é focável a qualquer momento. Ao receber foco, a composição aparece no estado final, sem esperar o reveal |
| Rolagem rápida | Composição que passou da tela antes de animar fica no estado final; nenhuma animação acumulada |
| Risco | Lentidão para varrer a lista (jornada secundária) |
| Mitigação | 600 ms por composição, sem gatilho ligado ao progresso da rolagem; o link funciona durante o reveal |

### 4.4 G-05 — Projects → página de projeto

Especificado na seção 6.

### 4.5 G-06 — Página de projeto: sequência de imagens

| Item | Especificação |
|---|---|
| Intenção | Ritmo editorial entre imagens |
| Gatilho | Entrada de cada imagem da sequência na tela, uma vez |
| Sequência | Imagem e legenda, se houver: opacidade e deslocamento de `motion.distance.subtle`, `motion.duration.slow`, `motion.ease.enter` |
| Elementos estáticos | Abertura (H1, metadados, imagem de capa), ficha técnica, texto do projeto e bloco de continuação. Sem animação de entrada |
| Estado inicial | Só para imagens ainda fora da tela (princípio 5), com proporção reservada |
| Sem JavaScript / sem GSAP | Sequência completa e visível |
| Reduced motion | Sem animação |
| Telas pequenas e toque | Só opacidade |
| Teclado e foco | As imagens não são focáveis (sem lightbox, UX04-04). Os links de continuação ficam fora do reveal |
| Risco | Rolagem lenta para quem busca a ficha |
| Mitigação | Ficha e texto estáticos e antes da sequência (UX §6.4); a sequência nunca segura a rolagem |

### 4.6 G-07 — Method

| Item | Especificação |
|---|---|
| Intenção | Tornar perceptível a ordem das etapas |
| Gatilho | Entrada da lista de etapas na tela, uma vez, para a lista inteira (não etapa por etapa ao longo da rolagem) |
| Sequência | Cada etapa (número, H3 e descrição): opacidade e deslocamento de `motion.distance.subtle`, `motion.duration.normal`, `motion.ease.enter`, na ordem da lista, com escalonamento de `motion.duration.instant` entre etapas (MO05-06). Exemplo: com cinco etapas, a última termina 720 ms após o gatilho (quatro intervalos de `instant` + uma duração `normal`; valor derivado, não token novo). O número real de etapas depende do requisito de conteúdo C-11 |
| Estado inicial | Só se a lista ainda estiver fora da tela (princípio 5) |
| Estado final | Lista ordenada completa, como no HTML |
| Sem JavaScript / sem GSAP | Lista completa e visível |
| Reduced motion | Sem animação; a ordem continua perceptível pela numeração |
| Telas pequenas e toque | Só opacidade, mesma ordem e escalonamento |
| Teclado e foco | O link opcional para `#contato` fica fora do reveal e é focável a qualquer momento |
| Risco | Linha do tempo que esconde etapas até o fim da rolagem |
| Mitigação | Gatilho único para a lista; nenhuma etapa depende do progresso da rolagem. A opção de 3D (G-08) fica para a Etapa 06 |

## 5. Cabeçalho na rolagem (G-09)

| Item | Especificação |
|---|---|
| Intenção | Discrição durante a leitura, presença quando necessário (UX §14) |
| Estados | **Topo**: página no início. **Discreto**: depois que o usuário rola além do topo (MO05-02) |
| Diferença entre estados | No estado discreto, aparece um divisor inferior (`border.width.default`, `color.border.subtle`). Altura, tamanho da marca, posição e tamanho dos links não mudam: nenhum deslocamento de layout e nenhuma mudança no deslocamento das âncoras |
| Superfície | Opaca (`color.surface.canvas`) nos dois estados, porque o cabeçalho passa sobre fotografias durante a rolagem (UX04-12) |
| Transição | Transição CSS de estado: `motion.duration.fast`, `motion.ease.standard` (D16) |
| Origem do estado | Determinada fora do componente: por um provider público de `motion/` montado em `app/`, sem GSAP (D17; MO05-03). O cabeçalho só recebe o estado e aplica a transição CSS |
| Visibilidade | Sempre visível. Nunca some, não recolhe ao descer |
| Âncoras e foco (WCAG 2.4.11) | A altura constante do cabeçalho é descontada na rolagem até âncoras e na rolagem que acompanha o foco. O heading de destino e o elemento com foco ficam inteiramente abaixo do cabeçalho (UX §7.4 e §11.6) |
| Sem JavaScript | Estado "topo" permanente; cabeçalho completo e funcional |
| Reduced motion | Mudança de estado com duração `0ms` |
| Telas pequenas | Mesmo comportamento; o botão "Menu" segue UX04-06 |
| Página de projeto | Mesmo comportamento |
| Camada | `z.header` (`design-tokens.md`, seção 9), sem mudança |

## 6. Transição Projects → página de projeto (G-05)

| Item | Especificação |
|---|---|
| Intenção | Continuidade visual entre a imagem na lista e a abertura do projeto |
| Ida | Ao ativar o link de um projeto, a imagem de capa na lista passa à posição e ao tamanho da imagem de capa na abertura da página de projeto, em `motion.duration.narrative`, `motion.ease.standard`. O restante da página nova aparece no estado final, sem animação de entrada. Técnica: View Transitions API, recurso nativo do navegador, sem biblioteca, como melhoria progressiva (MO05-01, aprovada) |
| Condição (MO05-01) | Se na Etapa 07 o suporte do framework à View Transitions API exigir recurso experimental ou não for estável, vale a alternativa, sem nova decisão: corte seco sempre |
| Durante a transição | Só a imagem de capa se move. O H1 e o restante da página nova estão no estado final desde o início da transição. Nenhum texto passa sobre a imagem (UX04-12) |
| Volta | Sem animação. Pelo botão voltar do navegador, a página principal reabre com a rolagem restaurada na posição em que o usuário estava. Pelo link "voltar a Projetos" (`/#projetos`), a navegação leva à âncora, com o heading visível abaixo do cabeçalho |
| Orientação | Na ida, a imagem é o fio de continuidade. Na volta, a posição restaurada evita desorientação |
| Foco | Na ida, o foco segue o comportamento padrão de navegação para a nova página; a transição não move nem prende o foco |
| Alternativa sem motion | Corte seco: a página de projeto aparece pronta, sem animação |
| Corte seco em | Reduced motion; telas pequenas e toque (resposta g); navegador sem suporte à técnica; imagem de capa indisponível; JavaScript indisponível (o link é um link comum e funciona) |
| Risco | Transição longa demais; desorientação ao voltar |
| Mitigação | Só a imagem anima, uma vez, em 900 ms; volta sem animação, com rolagem restaurada |

## 7. Feedback de estado em nível de feature

Sem motion narrativo e sem alterar os estados dos componentes compartilhados (`design-system.md`, seções 3 e 6; D16).

| Feature / elemento | Comportamento |
|---|---|
| Studio | Nenhuma animação. Texto, retratos e imagem no estado final. Links usam só os estados do Design System |
| Contact: validação | Mensagens de erro aparecem sem animação de entrada; o foco vai para o primeiro campo inválido ou para o resumo (`design-system.md`, seção 7.4) |
| Contact: enviando | Estado `loading` de `Button`, como no Design System; nenhuma animação adicional na feature |
| Contact: sucesso | A confirmação substitui o formulário sem animação de entrada; o foco vai para o heading da confirmação (UX04-10) |
| Contact: falha | Mensagem de status sem animação de entrada; formulário preservado |
| Menu em telas pequenas (UX04-06) | Abrir e fechar por transição CSS de estado de opacidade, `motion.duration.fast`, `motion.ease.standard`; sem deslizar. Reduced motion: `0ms`. Regras de foco da UX §7.2 inalteradas |
| Links de projeto (Projects) | Só os estados de `Link` do Design System; sem efeito de hover próprio na imagem |
| Todas | Sob reduced motion, duração `0ms`; o feedback continua por cor, borda ou forma (`design-tokens.md`, seção 11.2) |

## 8. Organização do motion por camada

Somente responsabilidades, conforme `architecture-base.md`, seções 4.2 e 5.4 (D4, D15, D16, D17). Sem código nem APIs.

| Camada | Responsabilidade nesta especificação |
|---|---|
| `lib/accessibility/` | Detectar a preferência de reduced motion (D15). Consumida por `motion/` e `three/` |
| `lib/design-tokens/` | Ponte tipada pela qual `motion/` lê durações, easings e distância (ADR-015). Nenhum literal em `motion/` |
| `motion/` (setup e carregamento) | Carregar o GSAP e o ScrollTrigger sob demanda (seção 9) e registrar o plugin |
| `motion/` (primitivas compartilhadas) | Uma primitiva de reveal na entrada da tela, parametrizada por tokens (com e sem deslocamento, com escalonamento opcional), que aplica o princípio 5 (só arma o estado inicial fora da tela) e o princípio 8 (uma vez) |
| `motion/reduced-motion/` | O que as animações GSAP fazem sob reduced motion: nenhuma animação, estado final imediato. Como o GSAP não é carregado nessa condição (seção 9), garante que nenhuma primitiva arme estado inicial |
| `motion/providers/` | Provider global montado por `app/`: carrega a camada sob demanda, expõe às features se o motion está disponível e fornece o estado "topo/discreto" do cabeçalho (MO05-03) |
| `features/projects/motion/` | Timelines de G-04 (lista) e G-06 (sequência na página de projeto); preparação da continuidade de G-05 (MO05-01) |
| `features/manifesto/motion/` | Timeline de G-03 |
| `features/method/motion/` | Timeline de G-07 |
| `features/hero` | G-01 por CSS no estilo da própria feature, com tokens semânticos de motion; sem GSAP e sem pasta `motion/` necessária |
| `features/studio`, `features/contact` | Nenhum motion narrativo; sem pasta `motion/` |
| `components/` | Somente transições CSS de estado (D16). Cabeçalho, rodapé e menu são compostos em `app/` com componentes compartilhados; recebem estado, não animam por conta própria |
| `app/` | Monta os providers de `motion/` (D17). Não acessa primitivas nem timelines |

## 9. Carregamento sob demanda do GSAP (R-4)

Estratégia, sem código. "Partial Hydration" e "Streaming" ficam para a Etapa 08 (R-4).

| Item | Estratégia |
|---|---|
| Primeira tela | Não depende do GSAP. Hero (G-01) por CSS, cabeçalho (G-09) por transição CSS de estado. O GSAP não entra no carregamento inicial |
| Quando carregar | Depois que a página termina de carregar e o navegador fica ocioso, uma única vez, e só se a preferência de reduced motion não estiver ativa (MO05-07) |
| O que carregar | GSAP e ScrollTrigger juntos, num pacote separado do carregamento inicial, pela camada `motion/` |
| Sob reduced motion | O GSAP não é carregado. Nenhum gancho precisa dele nessa condição (todos apresentam o estado final) |
| Sem JavaScript | O GSAP não existe; a página é completa |
| Falha ou atraso no carregamento | Tudo continua no estado final (D13: falha de motion não bloqueia o conteúdo). Elementos que entraram na tela antes do GSAP carregar não são escondidos depois (princípio 5) |
| Transição G-05 | Não depende do GSAP (MO05-01) |
| Impacto esperado na primeira tela | Nenhum código de motion no caminho crítico; H1 e imagem principal sem dependência de script; nenhum deslocamento de layout causado por motion. Valores reais medidos na Etapa 08 |

## 10. Regras de performance do motion

Medição real na Etapa 08 (ADR-010).

1. **Propriedades animáveis:** somente opacidade e deslocamento por transformação. Nenhuma animação de largura, altura, margem, posição no fluxo, tamanho de fonte ou recorte.
2. **Sem deslocamento de layout:** espaço de imagens reservado pela proporção; animação não muda o tamanho de nada; mudança de estado do cabeçalho sem mudança de altura.
3. **Primeira tela:** nenhum elemento fica oculto à espera do GSAP ou de um gatilho de rolagem. A entrada de G-01 é CSS, começa no primeiro quadro e não envolve H1 nem imagem principal.
4. **Limites de simultaneidade:** no máximo um grupo de reveal começa por gatilho; um grupo tem no máximo os elementos de uma composição (G-04, G-06), um bloco (G-03) ou uma lista (G-07). Nenhuma animação contínua ou em laço. Nenhuma animação ligada ao progresso da rolagem na v1.
5. **Duração máxima por elemento:** `motion.duration.slow`, exceto a imagem de capa em G-05 (`motion.duration.narrative`).
6. **Uma vez:** reveals concluídos não são reavaliados ao rolar de volta.
7. **Promoção de camada gráfica** só durante a animação; detalhe na Etapa 07.

## 11. Posição sobre R-5 para a Etapa 06

- **Viabilidade de orquestração:** compatível com o grafo (`architecture-base.md`, seção 5.4). A feature (por exemplo, `hero` ou `method`) pode importar tanto `motion/` quanto a entrada lazy de `three/`. A timeline da feature, em `features/*/motion/`, lê a passagem da seção pela tela e entrega à cena um dado simples de progresso. `motion/` e `three/` continuam sem se importar.
- **Sem pinning:** a cena acompanha a passagem natural da seção pela tela (resposta d); a rolagem não é segurada para a cena.
- **Sem GSAP na primeira tela:** se a Etapa 06 propuser presença espacial no Hero (G-02), ela não pode depender do GSAP para o primeiro quadro (seção 9) nem atrasar o H1 ou a imagem principal.
- **Reduced motion:** a cena não reage à rolagem; o que ela mostra nesse caso (imagem estática, quadro final ou nada) é decisão da Etapa 06, com a detecção em `lib/accessibility/` (D15).
- **Telas pequenas e toque:** sem cena controlada por rolagem, coerente com a resposta g; alternativa definida pela Etapa 06.
- **Method em 3D (G-08):** opção de baixa prioridade, condicionada à confirmação de custo baixo na Etapa 06 (resposta f).
- **O que fica para a Etapa 06:** cena, câmera, material, luz, orçamento de carregamento e a confirmação final da R-5 (nota AG-02b do roadmap).

## 12. Propostas e decisões do usuário

Nenhum token novo (TC-NN) e nenhuma proposta de ADR (respostas 8 e 9). Decididas pelo usuário em 2026-12-04: todas aprovadas pela recomendação, duas com condição; nenhuma alternativa escolhida, nenhuma recusada. Registro em `claude/governance/APPROVED_DECISIONS.md`. Não constituem o aceite do gate.

| ID | Proposta | Recomendação | Alternativa | Decisão do usuário (2026-12-04) |
|---|---|---|---|---|
| MO05-01 | Técnica da continuidade G-05 | View Transitions API, recurso nativo do navegador, sem biblioteca, como melhoria progressiva só da imagem de capa; corte seco quando não houver suporte. Sem ADR: não há dependência nova e o GSAP continua o sistema de animação (ADR-006). Suporte no framework fixado na Etapa 07 verificado nessa etapa | Corte seco sempre (descartar a continuidade na v1) | **Aprovada, com condição:** se na Etapa 07 o suporte do framework exigir recurso experimental ou não for estável, vale a alternativa, sem nova decisão |
| MO05-02 | Estado do cabeçalho na rolagem | Estado "discreto": divisor inferior aparece, sem mudança de altura nem de tamanho dos elementos | Estado "compacto" com altura menor, reservando a altura máxima para não deslocar o layout; ou sem mudança de estado | **Aprovada** |
| MO05-03 | Origem do estado do cabeçalho | Provider público de `motion/`, montado em `app/`, sem GSAP; o componente só recebe o estado | Sem mudança de estado (cabeçalho sempre igual), o que dispensa script | **Aprovada** |
| MO05-04 | Leitura de "conteúdo não oculto" em G-01 | A entrada CSS da frase e do link, que começa no primeiro quadro e não depende de JavaScript, não conta como "conteúdo oculto à espera de animação" | Entrada só por deslocamento, sem opacidade (frase e link sempre visíveis) | **Aprovada, com condição:** se a medição da Etapa 08 mostrar impacto da entrada da frase no LCP, vale a alternativa, sem nova decisão |
| MO05-05 | Manifesto (G-03) | Bloco único, sem escalonamento | Escalonamento por parágrafo com `motion.duration.instant` | **Aprovada** |
| MO05-06 | Method (G-07) | Escalonamento de `motion.duration.instant` entre etapas, gatilho único na entrada da lista | Lista revelada como bloco único, sem escalonamento | **Aprovada.** Número de etapas na seção 4.6 tratado como exemplo; o real depende do C-11 |
| MO05-07 | Momento do carregamento do GSAP | Depois do carregamento, com o navegador ocioso, sem reduced motion | Quando a primeira seção com motion (Manifesto) se aproximar da tela | **Aprovada** |

Propostas recusadas: nenhuma.

## 13. Dependências para outras etapas

| Etapa | O que segue |
|---|---|
| 06 — 3D | Posição sobre R-5 (seção 11); G-02 (Hero, presença espacial) e G-08 (Method, opção de baixa prioridade); regras de primeira tela, reduced motion, telas pequenas e ausência de pinning |
| 07 — Implementação | Implementar as seções 4 a 10; primitiva de reveal e provider de `motion/`; desconto da altura do cabeçalho em âncoras e foco; regra de lint que impeça GSAP em `components/` e `app/` (D16, D17). **Condição de MO05-01:** verificar o suporte do framework fixado à View Transitions API; se exigir recurso experimental ou não for estável, aplicar corte seco sempre, sem nova decisão. Observações P-2 e P-3 (seção 14.1) e O-2 e O-3 (seção 14.2) |
| 08 — Performance | Medir LCP, CLS e INP com e sem motion; confirmar que o GSAP fica fora do carregamento inicial; esclarecer Partial Hydration e Streaming (R-4). **Condição de MO05-04:** medir o impacto da entrada da frase do Hero no LCP; se houver impacto, aplicar a alternativa (só deslocamento, sem opacidade), sem nova decisão. Observação P-4 da seção 14.1 |
| 09 — QA | Testar cada gancho sem JavaScript, sob reduced motion, em telas pequenas e por teclado; voltar do projeto com a rolagem restaurada; âncoras e foco nunca sob o cabeçalho |

## 14. Critérios de aceite (verificáveis por leitura)

Marcação conferida na revisão de coerência de 2026-12-04 (seção 14.2).

- [x] Cada gancho da UX §14 tem decisão registrada (adotar, ajustar, descartar ou fora da etapa), com motivo (seção 3).
- [x] Cada gancho adotado ou ajustado tem comportamento sem JavaScript/GSAP e sob reduced motion (seções 4 a 6).
- [x] Cada gancho adotado ou ajustado tem comportamento em telas pequenas e por teclado (seções 4 a 6).
- [x] Nenhuma duração, easing ou distância fora de `design-tokens.md`, seção 11.1; `motion.duration.narrative` só em G-05. *Com a observação O-1 da seção 14.2.*
- [x] Nenhum GSAP nem animação narrativa em componente compartilhado (seções 5, 7 e 8; D16).
- [x] Nenhum conteúdo oculto à espera de animação; H1 e imagem principal não atrasados (princípios 5 e 6; MO05-04). *Após a correção C-1.*
- [x] Nenhuma rolagem sequestrada; nenhum pinning; nenhuma rolagem suave.
- [x] Cabeçalho sempre visível, sem deslocamento de layout, nunca cobrindo âncora nem foco (seção 5).
- [x] Nenhum texto sobre fotografia; ordem, conteúdo e superfícies inalterados.
- [x] Studio e Contact sem motion narrativo (seção 7).
- [x] Fronteiras D4, D15, D16 e D17 respeitadas (seção 8); nenhuma biblioteca nova.
- [x] R-4 definida (seção 9); posição sobre R-5 registrada (seção 11).
- [x] Nenhuma decisão de código, API, configuração ou 3D.
- [x] Propostas MO05 decididas pelo usuário (seção 12); nenhum TC-NN; nenhum ADR novo.
- [x] Revisão de custo de carregamento (agente 06) registrada (seção 14.1).
- [x] Revisão de coerência (agente 07) registrada (seção 14.2).
- [x] O usuário aprova a experiência no gate da Etapa 05. *ACEITO em 2026-12-04 (seção 17).*

### 14.1 Revisão de custo de carregamento (2026-12-04)

**Revisor:** Performance Agent (`docs/agents/06-performance-agent.md`), coordenado pelo Project Orchestrator. **Objeto:** seções 9 e 10 deste documento, versão 0.2. **Resultado:** conforme, sem bloqueio, com três observações para as Etapas 07 e 08. É revisão de estratégia, sem medição: a medição real fica para a Etapa 08 (ADR-010). Não é o aceite do gate.

| Verificação | Resultado | Evidência |
|---|---|---|
| GSAP fora do caminho crítico (Lazy Motion, ADR-010) | Conforme | Seção 9: primeira tela sem GSAP; carregamento único, em pacote separado, com o navegador ocioso (MO05-07) |
| Primeira tela e LCP | Conforme, com condição | H1 e imagem principal estáticos e sem dependência de script (princípio 6). A entrada da frase do Hero pode influir no LCP; coberta pela condição de MO05-04, medida na Etapa 08 |
| Reduced motion sem custo | Conforme | Seção 9: GSAP não carregado sob reduced motion |
| Deslocamento de layout | Conforme | Seção 10, itens 1 e 2: só opacidade e transformação; proporção de imagens reservada; cabeçalho com altura constante |
| Custo de execução | Conforme | Seção 10, itens 4 a 6: um grupo por gatilho; reveal uma vez; sem animação contínua nem ligada ao progresso da rolagem |
| Falha de carregamento | Conforme | Seção 9: conteúdo no estado final se o GSAP falhar (D13) |

**Observação P-2 (Etapa 07):** a detecção de entrada na tela não deve executar cálculo a cada quadro de rolagem nem leitura repetida de layout; elementos armados fora da tela usam só opacidade e transformação, o que não afeta o CLS.  
**Observação P-3 (Etapa 07):** imagens abaixo da dobra carregam sob demanda; o reveal pode começar antes de a imagem estar pronta. A estratégia de carregamento de imagem (otimização de imagem, ADR-010) deve antecipar o carregamento das imagens que se aproximam da tela, sem esconder conteúdo nem mudar o motion especificado.  
**Observação P-4 (Etapa 08):** este documento não fixa orçamento numérico. A Etapa 08 mede o peso do pacote de motion, o efeito do carregamento ocioso no INP e no tempo de bloqueio, o efeito da transição G-05 e, pela condição de MO05-04, o impacto da entrada da frase do Hero no LCP.

### 14.2 Revisão de coerência (2026-12-04)

**Revisor:** Technical Review Agent (`docs/agents/07-technical-review-agent.md`), coordenado pelo Project Orchestrator. **Objeto:** este documento na versão 0.2. **Resultado:** conforme, após três correções de redação (C-1 a C-3, aplicadas nesta versão sem mudar decisão), com quatro observações que não bloqueiam o gate. A revisão não é o aceite do gate.

| Verificação | Resultado | Evidência |
|---|---|---|
| Todo gancho da UX §14 com decisão, comportamento sem motion e sob reduced motion | Conforme | Seção 3: os nove momentos da UX §14 (G-01 a G-10; G-02 e G-08 encaminhados à Etapa 06). Seções 4.1 a 4.6, 5 e 6: linhas "sem JavaScript / sem GSAP" e "reduced motion" em todos os adotados ou ajustados |
| Nenhum valor fora dos motion tokens | Conforme, com O-1 | Citados apenas `motion.duration.instant`, `fast`, `normal`, `slow`, `narrative`; `motion.ease.standard`, `enter`; `motion.distance.subtle`. Divisor do cabeçalho com `border.width.default` e `color.border.subtle` (tokens existentes). `narrative` só em G-05. Nenhum TC-NN |
| Nenhum GSAP nem animação narrativa em componente compartilhado (D16) | Conforme | Seção 5: cabeçalho só com transição CSS de estado, estado vindo de fora (MO05-03). Seção 7: menu e estados do Design System sem animação narrativa. Seção 8: `components/` só com transições CSS de estado |
| Nenhum conteúdo oculto à espera de animação; H1 e imagem principal não atrasados | Conforme, após C-1 e C-2 | Princípio 5 (estado inicial só fora da tela); G-01 por CSS no primeiro quadro (MO05-04, com condição); princípio 6 com a exceção de G-05 explicitada (C-1); H1 da página de projeto no estado final desde o início da transição (C-2) |
| Nenhuma rolagem sequestrada; pinning dentro do decidido | Conforme | Princípio 7; seção 10, item 4; seção 11. Sem pinning (resposta d), sem rolagem suave (resposta 9) |
| Cabeçalho nunca cobre âncora nem foco | Conforme | Seção 5: sempre visível, altura constante descontada na rolagem até âncoras e foco (WCAG 2.4.11) |
| Nenhum texto sobre fotografia; ordem, conteúdo e superfícies inalterados | Conforme | Princípios 12 e 13; cabeçalho opaco (seção 5); seção 6 "durante a transição". Nenhuma seção, conteúdo ou superfície alterados |
| Studio e Contact sem motion narrativo | Conforme | Seção 7; seção 8 (sem pasta `motion/` nessas features) |
| Todo gancho adotado com comportamento em telas pequenas e por teclado | Conforme | Linhas "telas pequenas" e "teclado e foco" nas seções 4.1 a 4.6, 5 e 6 |
| Fronteiras D4, D15, D17; nenhuma biblioteca nova | Conforme, com O-2 | Seção 8: setup e primitivas em `motion/`, timelines em `features/*/motion/`, detecção em `lib/accessibility/`, `app/` só com providers. Stack: GSAP + ScrollTrigger; View Transitions API é recurso nativo, sem dependência (MO05-01) |
| R-4 definida; posição sobre R-5 registrada | Conforme | Seções 9 e 11 |
| Nenhuma decisão de código, API ou 3D | Conforme | Responsabilidades e comportamento, sem nomes de funções, hooks, props ou configuração. "View Transitions API" e "provider" nomeiam o recurso da plataforma e a pasta já prevista (D17), sem desenho de interface. 3D só como posição e encaminhamento (seção 11) |

**Correção C-1 (aplicada):** o princípio 6 dizia que a imagem principal é estática em todas as páginas, mas G-05 move a imagem de capa da página de projeto. Acrescentada a exceção, com a imagem visível durante todo o percurso.  
**Correção C-2 (aplicada):** a seção 6 dizia que o H1 do projeto "está no estado final quando a transição termina", o que admitia atrasá-lo. Passou a "estado final desde o início da transição".  
**Correção C-3 (aplicada):** o princípio 14 e o cabeçalho da seção 3 ainda falavam em "proposta"; atualizados para as decisões aprovadas.

**Observação O-1 (não bloqueia):** o "720 ms" da seção 4.6 é um exemplo derivado de tokens (quatro `instant` + um `normal`), não um valor novo; o número real de etapas depende do C-11.  
**Observação O-2 (Etapa 07):** a entrada do Hero (G-01) e as transições CSS de estado respeitam reduced motion pela preferência lida no próprio CSS; a detecção em `lib/accessibility/` (D15) serve às camadas em JavaScript. A Etapa 07 garante que os dois caminhos obedeçam à mesma preferência, inclusive se ela mudar durante a sessão (o GSAP não deve ser usado se a preferência for ativada depois do carregamento).  
**Observação O-3 (Etapa 07):** durante os 900 ms de G-05, a imagem em movimento não pode cobrir o H1 nem o elemento com foco, e a interação durante a transição deve ser verificada. Se isso não puder ser garantido, o caso volta ao usuário como proposta; esta revisão não cria regra nova.  
**Observação O-4 (risco):** a revisão foi feita pelo mesmo assistente que redigiu o documento; não há segundo revisor independente.

## 15. Pontos para o aprovador

Respondidos pelo usuário em 2026-12-04: todas aprovadas pela recomendação; MO05-01 e MO05-04 com condição; MO05-06 com o número de etapas como exemplo (seção 12). Mantidos como registro das perguntas feitas.

1. Aprova a View Transitions API como melhoria progressiva para a imagem de capa, sem ADR, ou prefere corte seco sempre? (MO05-01)
2. O estado do cabeçalho na rolagem é o "discreto" (divisor inferior, mesma altura) ou o "compacto"? (MO05-02)
3. O estado do cabeçalho vem de um provider público de `motion/` montado em `app/`, ou o cabeçalho fica sem mudança de estado? (MO05-03)
4. A entrada CSS da frase e do link do Hero, a partir de opacidade zero no primeiro quadro, é aceitável, ou só deslocamento? (MO05-04)
5. Manifesto como bloco único? (MO05-05)
6. Method com escalonamento de `motion.duration.instant` entre etapas? (MO05-06)
7. GSAP carregado com o navegador ocioso após o carregamento, ou ao se aproximar do Manifesto? (MO05-07)

## 16. Histórico do documento

| Versão | Data | Alterações |
|---|---|---|
| 0.1 | 2026-12-04 | Proposta inicial a partir das respostas de briefing do usuário: princípios, inventário dos ganchos da UX §14, especificação de G-01, G-03, G-04, G-05, G-06, G-07 e G-09, feedback de estado, organização por camada, R-4, posição sobre R-5, propostas MO05-01 a MO05-07, dependências e critérios de aceite. |
| 0.2 | 2026-12-04 | Decisões MO05-01 a MO05-07 do usuário aplicadas (todas pela recomendação; nenhuma recusada): condições de MO05-01 (seção 6 e dependência da Etapa 07) e MO05-04 (seção 4.1 e dependência da Etapa 08); número de etapas do Method tratado como exemplo dependente do C-11 (seção 4.6); coluna de decisão na seção 12; seção 15 marcada como respondida. Revisão de custo de carregamento (seção 14.1) e revisão de coerência (seção 14.2) registradas; correções C-1 a C-3 aplicadas; critérios da seção 14 conferidos. |
| 1.0 | 2026-12-04 | Gate "Experiência aprovada" aceito pelo usuário (G5). Conteúdo da versão 0.2 aprovado sem ajustes; registro na seção 17. |

## 17. Registro do aceite do gate

**Estado: ACEITO em 2026-12-04.** A Etapa 05 está concluída e a Etapa 06 está liberada.

| Campo | Valor |
|---|---|
| Aprovador | Usuário, proprietário do projeto |
| Data | 2026-12-04 |
| Resposta do usuário | "ACEITO" |
| Resultado | ACEITO, sem ressalvas nem ajustes solicitados |
| Escopo | Versão 0.2 promovida a 1.0: princípios, ganchos e especificações (seções 2 a 8), R-4 (seção 9), regras de performance (seção 10), posição sobre R-5 (seção 11); decisões MO05-B e MO05-01 a MO05-07, com as condições de MO05-01 e MO05-04; revisões das seções 14.1 e 14.2 |
| Riscos aceitos com o gate | Os oito riscos do dossiê apresentado em 2026-12-04: suporte da View Transitions API (condição de MO05-01); impacto da entrada do Hero no LCP (condição de MO05-04); custos não medidos até a Etapa 08; reveals não vistos com conteúdo real; número de etapas do Method dependente do C-11; viabilidade da R-5 dependente da Etapa 06; divisor do cabeçalho não validado sobre fotografias reais; revisão feita pelo mesmo assistente que redigiu o entregável |
| Segue para outras etapas | Etapa 06: posição sobre R-5 (seção 11), ganchos G-02 e G-08. Etapa 07: condição de MO05-01; observações P-2, P-3, O-2 e O-3. Etapa 08: condição de MO05-04; observação P-4; Partial Hydration e Streaming (R-4). Etapa 09: testes da seção 13 |
| Limite | A aprovação especifica o motion; não autoriza código, CSS, configuração nem cenas 3D |
