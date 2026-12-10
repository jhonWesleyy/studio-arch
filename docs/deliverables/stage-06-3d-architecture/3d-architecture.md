# Etapa 06 — 3D Architecture

## 1. Status, versão, escopo e fontes

**Status:** aprovado — gate "Performance validada" ACEITO com condições pelo usuário em 2026-12-10 (seção 19)  
**Versão:** 1.0.1  
**Data:** 2026-12-10  
**Etapa:** 06 — 3D Architecture, liberada pelo aceite G5 de 2026-12-04 e iniciada a pedido do usuário em 2026-12-09  
**Gate:** Performance validada (lido conforme AG-02b e IN-04)  
**Aprovador do gate:** usuário, proprietário do projeto  
**Autor:** 3D Experience Agent (`docs/agents/04-3d-experience-agent.md`), coordenado pelo Project Orchestrator (`docs/agents/00-project-orchestrator.md`)

### Escopo

Especificação da experiência 3D do site: estratégia, decisão sobre cada gancho de 3D da UX, cena, câmera, materiais, iluminação, orquestração com a rolagem (R-5), política de exibição e fallback, orçamento e estratégia de carregamento, falhas, organização por camada e decisão sobre shaders (D11).

Fora do escopo: código, CSS, nomes de funções, hooks, props, APIs, versões e configuração (Etapa 07); medição real de performance (Etapa 08). Nenhuma decisão aprovada (ADR-001 a ADR-015, `design-tokens.md` 1.1, `design-system.md` 1.1, `ux-architecture.md` 1.0, `motion-architecture.md` 1.0, decisões D, UX04, MO05, AG e IN) é alterada por este documento.

### Convenções deste documento

- "Cena viva" = renderização 3D em tempo real no navegador.
- "Pôster" = imagem estática do estado final da cena, usada como fallback.
- "Cena elegível" = cena carregada e já exibida no lugar do pôster ao menos uma vez nesta visualização, esteja em movimento ou parada pela pessoa (seção 9.2), com as condições da primeira linha da seção 10 satisfeitas desde o carregamento da página. Antes da primeira exibição, a cena carregada ainda não é elegível. Deixa de ser elegível pelas causas da seção 10 e não volta a sê-lo na mesma visualização da página (A-1, A-2, N-1).
- "Visualização da página" = a página principal desde que foi carregada até ser recarregada ou fechada; voltar a ela pela navegação interna da mesma aba não inicia uma nova visualização.
- "Progresso" = número entre 0 e 1 que descreve a passagem da área da cena pela tela.
- "Parâmetro de cena" = valor interno da cena (câmera, luz, material, geometria), especificado aqui e revisado no gate, sem virar token (IN-02).
- Cor e valor de motion são sempre tokens de `design-tokens.md`, citados pelo nome (IN-02; ADR-015).

### Fontes

- `claude/context/CURRENT_STATUS.md`; `claude/governance/APPROVED_DECISIONS.md`: D5, D11, D13, D15, D17, UX04-11, UX04-12, UX04-13, MO05-B, MO05-07, AG-02b, IN-01 a IN-04, 3D06-B.
- `docs/PROJECT ROADMAP.md`: Etapa 06 e nota de interpretação do gate.
- `docs/PROJECT MASTER CONTEXT.md`: seções 19, 23, 24 e 25.
- `docs/adr/`: ADR-007, ADR-010, ADR-015.
- `docs/deliverables/stage-01-architecture/architecture-base.md`: seções 4.3, 4.4, 5.4, 5.6 e 7; ressalvas R-5 e R-6 (seção 9.3).
- `docs/deliverables/stage-02-design-tokens/design-tokens.md` 1.1: seções 5, 9, 10 e 11.
- `docs/deliverables/stage-03-design-system/design-system.md` 1.1: seções 4.3, 5.4, 7.5 e 9.
- `docs/deliverables/stage-04-ux-architecture/ux-architecture.md` 1.0: seções 6.1, 6.5 e 14.
- `docs/deliverables/stage-05-motion-architecture/motion-architecture.md` 1.0: seções 2, 4.6, 8, 9, 10 e 11.
- W3C, *Understanding SC 2.2.2: Pause, Stop, Hide* (WCAG 2.2, nível A) e *Understanding SC 2.3.3: Animation from Interactions* (WCAG 2.2, nível AAA), consultados em 2026-12-09 (seção 9.1).

### Interpretações confirmadas pelo usuário (2026-12-09)

Registradas em `APPROVED_DECISIONS.md`. Não alteram os textos aprovados que interpretam.

| ID | Resumo |
|---|---|
| IN-01 | A regra de `motion-architecture.md` §10.4 vale para o motion do DOM. A cena 3D pode acompanhar o progresso natural da rolagem, sem pinning, sem prender nem atrasar conteúdo, respeitando telas pequenas e toque |
| IN-02 | TC só para valores novos do sistema visual (cores fora da paleta, valores de motion). Câmera, luzes e materiais são parâmetros de cena especificados aqui e revisados no gate |
| IN-03 | UX04-12 vale para renders 3D: o 3D ocupa área própria, nunca sob texto. Se não couber num gancho, recomendar o descarte |
| IN-04 | Orçamento com propostas mensuráveis e justificadas para código, assets e carregamento, revisadas pelo agente 06; medição na Etapa 08 |

### Respostas de briefing do usuário (2026-12-09, 3D06-B)

| # | Tema | Resposta do usuário |
|---|---|---|
| a | G-02 (Hero, presença espacial) | Descartar |
| b | G-08 (Method) | Adotar, acompanhando a passagem da seção pela tela, sem pinning; em telas pequenas, toque e reduced motion, quadro estático |
| c | Natureza do volume | Abstrato, sem asset do escritório |
| d | Topologia do canvas | Canvas local, montado pela feature pela entrada lazy de `three/`; sem canvas persistente em `app/` |

## 2. Princípios e limites

1. **O 3D amplifica a narrativa e nunca compete com o conteúdo** (contexto mestre, seção 23; ADR-011). A cena só existe onde explica algo que o texto já diz: a ordem e a evolução do método.
2. **Área própria, nunca sob texto** (IN-03; UX04-12). Nenhum texto, heading ou controle fica sobre a cena, e a cena não contém texto.
3. **Rolagem do usuário** (IN-01; `motion-architecture.md`, princípio 7). A cena acompanha a posição da rolagem; não há pinning, rolagem suave nem atraso de conteúdo. A lista de etapas nunca espera a cena.
4. **Decorativa** (`design-tokens.md`, seção 9). A cena não recebe foco, não captura ponteiro, não tem interação própria e é ignorada por tecnologias assistivas. O sentido está inteiro na lista ordenada do Method. O único elemento interativo ligado à cena é o controle de parar a animação, que fica fora dela (seção 9.2).
5. **Movimento limitado e controlável pelo usuário.** Sem rotação ociosa, laço nem movimento contínuo (`design-tokens.md` §11.1; `motion-architecture.md` §10.4). Como a orientação do W3C trata como automático o movimento que começa ao rolar um elemento até a tela, a cena viva que acompanha a rolagem exige um mecanismo para parar ou ocultar o movimento (WCAG 2.2.2, nível A; seção 9.1). O usuário escolheu esse caminho e aprovou o controle da seção 9.2 (3D06-08, opção A).
6. **Falha nunca bloqueia** (D13; `architecture-base.md`, seção 5.6). Sem 3D, a seção é a mesma, com o pôster ou sem visual.
7. **Somente tokens para cor e motion** (IN-02; ADR-015). Cores e a duração de suavização vêm da ponte `lib/design-tokens/`. Nenhuma cor fora da paleta; nenhum valor de motion novo.
8. **Nada no carregamento inicial** (ADR-010, "Lazy 3D"). A primeira tela não carrega código nem asset 3D.
9. **Superfície e ordem inalteradas** (UX04-01, UX04-11). Method continua em `subtle`, na mesma posição.

## 3. Inventário de ganchos

Os ganchos da Etapa 06 em `ux-architecture.md`, seção 14.

| # | Momento (UX §14) | Decisão | Motivo |
|---|---|---|---|
| G-02 | Hero — presença espacial | **Descartado** (3D06-B, a) | Pela IN-03, o volume teria de ocupar área própria na primeira tela, disputando espaço com o H1, a frase e a fotografia real, que é a prova principal (UX §6.1). Estaria também no caminho do LCP e da meta de Performance 95+ no perfil mobile do Lighthouse (ADR-010). O Hero segue o G-01 da Etapa 05, sem 3D. Fallback sem 3D: é o próprio Hero aprovado |
| G-08 | Method — volume que evolui de estudo a edifício | **Adotado** (3D06-B, b) | O Method não tem fotografia, fica abaixo da dobra e trata de processo, que um volume em evolução torna perceptível sem competir com a obra real. Custo baixo confirmado pela seção 11 (condição de `motion-architecture.md` §11). Fallback sem 3D: pôster ou nenhum visual (seção 10) |

Projects, página de projeto, Manifesto, Studio e Contact continuam sem 3D (UX §6).

## 4. Cena única: "Volume do método" (`features/method`)

| Item | Especificação |
|---|---|
| Intenção | Tornar visível que cada etapa do método transforma o projeto, do estudo ao edifício |
| Composição em ≥ `breakpoint.lg` | `Grid` de 12 colunas (DS03-04): a lista ordenada de etapas ocupa um bloco de colunas (coluna da lista) e a coluna da cena ocupa outro bloco, lado a lado, sem sobreposição. Na coluna da cena, de cima para baixo: a linha do controle "Parar animação" (seção 9.2) e a área da cena. O link opcional para `#contato` fica numa linha própria **abaixo das duas colunas**, alinhado ao início da coluna da lista (A-4). A distribuição exata de colunas é detalhe de composição da Etapa 07, dentro da grade aprovada |
| Proporção | A área da cena tem proporção fixa reservada (recomendação: 4:5, retrato), para que pôster e cena ocupem o mesmo espaço e nada se desloque |
| Posição | A linha do controle começa alinhada ao início da lista; a área da cena vem logo abaixo dela, no fluxo normal da seção. Nada é fixo nem "grudado" na tela (sem pinning e sem comportamento sticky) |
| Composição abaixo de `breakpoint.lg` | Uma coluna: H2, lista de etapas e, depois da lista, o pôster na largura do `Container`; o link opcional para `#contato` vem depois (3D06-01) |
| Volume | Abstrato (3D06-B, c): massas e planos ortogonais, sem representar obra real nem detalhes figurativos (sem pessoas, vegetação, mobiliário ou texto) |
| Estados (exemplo com cinco etapas) | 1. massa bruta (estudo); 2. massa subdividida em volumes; 3. recortes de aberturas e recuos; 4. planos de cobertura e lajes; 5. volume completo (edifício). Um estado por etapa do método; o número real depende do C-11, como em MO05-06 |
| Pegada | A projeção do volume no chão é a mesma em todos os estados, o que permite a sombra estática da seção 7 |
| Transformação entre estados | Interpolada e proporcional ao progresso da rolagem (seção 9; 3D06-08, opção A). Elementos mudam de escala, posição ou opacidade **sempre de forma gradual**; nenhum elemento aparece ou desaparece de uma vez. Assim, nem a rolagem rápida para cima e para baixo produz alternância brusca de áreas claras e escuras (WCAG 2.3.1, nível A; A-8) |
| Relação com o texto | A cena não destaca a etapa "atual" nem cria ligação visual com cada item da lista. A lista continua com o motion de G-07 (gatilho único), independente da cena |

## 5. Câmera

Parâmetros de cena (IN-02). Valores de referência, ajustáveis na Etapa 07 dentro destas faixas, sem nova decisão.

| Item | Especificação |
|---|---|
| Tipo | Perspectiva com campo de visão estreito, entre 25° e 35° (recomendação: 30°), que se aproxima de uma vista axonométrica sem distorção acentuada |
| Enquadramento | Vista elevada, a cerca de 30° acima do horizonte e 40° de rotação em relação à fachada principal; o volume completo cabe na área com margem |
| Movimento | Nenhum. A câmera é fixa em todos os estados; só a geometria evolui |
| Interação | Nenhuma: sem órbita, zoom, arrasto ou resposta ao ponteiro |

## 6. Materiais e cor

| Item | Especificação |
|---|---|
| Tipo de material | Fosco, de iluminação física simples, sem reflexo especular perceptível nem metalicidade |
| Texturas e ambiente | Nenhuma textura, nenhum mapa de ambiente HDR |
| Fundo | Canvas transparente: o fundo visível é a própria superfície `color.surface.subtle` da seção (UX04-11) |
| Cores (3D06-02, decidida) | Lidas pela ponte `lib/design-tokens/`, de tokens semânticos existentes: massas em `color.surface.canvas`; planos de cobertura e lajes em `color.surface.raised`; tom da sombra em `color.text.primary`. Nenhuma cor nova, nenhum token novo, nenhuma proposta TC (seção 6.1) |
| Variação tonal | Vem só da luz (seção 7), não de cores adicionais |
| Espaço de cor | As cores da ponte são interpretadas como sRGB, e a saída é sRGB. Sem tone mapping de efeito cinematográfico que altere a paleta: uma face voltada para a luz deve ter o mesmo tom do token de origem. A Etapa 07 verifica por amostra, comparando uma face iluminada com o token |
| Contraste | Não se aplica: a cena é decorativa e não carrega informação (princípio 4) |

### 6.1 Mapeamento semântico das cores da cena (3D06-02)

**Decisão do usuário (2026-12-09):** manter os tokens semânticos existentes. Sem TC-04, sem tokens novos, sem valores de cor novos e sem alteração da paleta.

| Papel na cena | Token semântico usado | Primitivo e valor (inalterados) | Tipo de uso |
|---|---|---|---|
| Massas do volume | `color.surface.canvas` | `neutral.50`, `#F7F6F2` | Cor base do material, modulada pela luz |
| Planos de cobertura e lajes | `color.surface.raised` | `neutral.0`, `#FFFFFF` | Cor base do material, modulada pela luz |
| Tom da sombra de contato | `color.text.primary` | `neutral.900`, `#22221F` | Tom aplicado com opacidade baixa (parâmetro de cena, IN-02) |

**Uso de `color.text.primary` na sombra.** É uma escolha de mapeamento semântico, não uma relação com texto. O token foi escolhido por ser o semântico existente que aponta para `neutral.900`, o tom-base das sombras já aprovadas da interface: `shadow.subtle` e `shadow.overlay` usam `rgb(34 34 31 / …)`, que é `neutral.900` (`design-tokens.md` §8.2). A sombra da cena não é cor sólida: é esse tom com opacidade baixa sobre `color.surface.subtle`. A opacidade é parâmetro de cena, não token nem cor nova.

**Regras do mapeamento:**

- A cena só lê esses três tokens pela ponte. Nenhuma cor literal em `three/` (ADR-015).
- O mapeamento é desta especificação e não muda o significado dos tokens na interface. O papel de `color.text.primary` no Design System continua sendo texto principal.
- Consequência aceita: se um desses tokens mudar por motivo de interface, a cor da cena muda junto. Qualquer proposta futura de mudança desses tokens deve citar o efeito na cena.
- Para quem implementa, o vínculo entre o papel na cena e o token fica registrado nesta tabela e nos comentários de documentação da Etapa 07. O nome do token não basta para explicar o uso.

## 7. Iluminação

| Item | Especificação |
|---|---|
| Luzes | Uma luz direcional fixa (vinda do alto, à esquerda, a cerca de 45° de elevação) e uma luz de preenchimento ambiente ou hemisférica. Nenhuma outra luz |
| Intensidades | Parâmetros de cena (IN-02), ajustados na Etapa 07 para cumprir a regra de espaço de cor da seção 6 |
| Sombra | Sombra de contato suave sob o volume, calculada uma vez a partir da pegada constante (seção 4). Sem sombra dinâmica recalculada por quadro |
| Mudança com o progresso | Nenhuma. A luz é a mesma em todos os estados |

## 8. Shaders (D11)

**Nenhum shader customizado na v1 e nenhuma pasta nova em `three/`** (3D06-05). Materiais padrão da biblioteca atendem à seção 6. A árvore de `three/` (`canvas/`, `lights/`, `materials/`, `scenes/`, `hooks/`) permanece como registrada no contexto mestre, seção 16. Se a Etapa 07 encontrar necessidade real, ela volta ao usuário como proposta.

## 9. Orquestração com a rolagem (R-5)

**R-5 confirmada**, sob IN-01: a cena controlada pela rolagem é viável e é orquestrada pela feature, sem violar o grafo (`architecture-base.md`, seção 5.4).

| Item | Especificação |
|---|---|
| Fonte do progresso | `features/method/motion/` usa a primitiva de `motion/` (com ScrollTrigger, carregado com o navegador ocioso, MO05-07) para ler a passagem da área da cena pela tela e produzir o progresso |
| Entrega à cena | A feature passa o progresso, um número simples, à entrada lazy de `three/`. `motion/` e `three/` não se importam |
| Início e fim | Progresso 0 quando o topo da área da cena entra pela base da tela; 1 quando a base da área chega ao terço superior da tela. Assim, toda a evolução acontece com a área visível. **Na rolagem para baixo**, como a linha do controle fica acima da área (seção 9.2.3), o controle entra na tela antes de o movimento começar (A-3). Na rolagem para cima, o movimento pode começar antes de o controle estar visível; o controle já existe e é alcançável por Tab (limite aceito, seção 17; N-2) |
| Suavização (3D06-07) | O progresso aplicado à cena segue o da rolagem com atraso máximo de `motion.duration.fast` (token existente), para evitar saltos com roda de mouse. Nenhum valor de motion novo |
| Sentido | A cena acompanha a posição nos dois sentidos: ao rolar para cima, o volume volta a estados anteriores. O "reveal uma vez" de `motion-architecture.md` (princípio 8) vale para o DOM, não para a cena (IN-01) |
| Sem pinning | A rolagem nunca é segurada nem desacelerada para a cena |
| Pôster → cena | A troca do pôster pela cena viva só acontece com a área fora da tela. Se a área estiver visível quando a cena ficar pronta, a troca espera a próxima saída da área da tela. Evita salto visível do estado final (pôster) para o estado do progresso |

A tabela acima descreve a cena que acompanha a rolagem (3D06-B, b). Com a opção A de 3D06-08, escolhida pelo usuário, ela continua válida, somada ao controle de parar da seção 9.2. A suavização com `motion.duration.fast` (3D06-07, aprovada) continua aplicável.

### 9.1 Movimento da cena e WCAG 2.2.2 (3D06-08)

**Critério.** WCAG 2.2, SC 2.2.2 Pause, Stop, Hide, **nível A**: para informação em movimento que (1) começa automaticamente, (2) dura mais de cinco segundos e (3) é apresentada em paralelo com outro conteúdo, deve haver um mecanismo para pausar, parar ou ocultar, salvo quando o movimento for essencial para a atividade.

**Orientação do W3C (Understanding 2.2.2, consultado em 2026-12-09).** "Começa automaticamente" se refere a animações que não resultam da ativação intencional do usuário, como acionar um link ou botão. O documento inclui expressamente o movimento que começa por interação indireta, citando "scrolling an element into view" (rolar um elemento até a tela). Acrescenta que esse conteúdo também pode falhar no SC 2.3.3 Animation from Interactions (nível AAA). O 2.3.3 cita como exemplo, entre as animações não essenciais, elementos decorativos que se movem enquanto o conteúdo principal é rolado.

**Aplicação à cena viva que acompanha a rolagem:**

| Condição do SC 2.2.2 | Avaliação |
|---|---|
| Começa automaticamente | **Sim.** O usuário rola para ler a lista, não para acionar a cena; o movimento começa quando a área entra na tela, por interação indireta |
| Dura mais de cinco segundos | **Pode durar.** A evolução se distribui por toda a passagem da área pela tela (seção 9). Quem lê a lista devagar vê o volume em movimento, com pausas, por bem mais de cinco segundos. A duração depende do ritmo de leitura e não pode ser garantida abaixo de cinco segundos |
| Em paralelo com outro conteúdo | **Sim.** A cena fica ao lado da lista de etapas que está sendo lida |
| Essencial | **Não.** A cena é decorativa (princípio 4); o sentido está inteiro na lista |

**Conclusão:** a afirmação da versão 0.2 ("atende ao WCAG 2.2.2 sem controle de pausa") **não se sustenta**. O argumento de que o volume "só se move quando a rolagem muda" não resolve o problema, porque a orientação do W3C trata o início por rolagem como automático e o critério não exige movimento autônomo. A preferência de reduced motion (cena substituída pelo pôster, seção 10) atende ao 2.3.3, mas **não** satisfaz o 2.2.2, que exige um mecanismo disponível a todos os usuários na própria página. Como o 2.2.2 é nível A e o projeto exige WCAG 2.2 (contexto mestre, seção 27), a cena viva que acompanha a rolagem só pode seguir com uma das opções abaixo.

**Opções apresentadas na versão 0.3** (mantidas como registro; o usuário escolheu a opção A em 2026-12-09):

| Opção | Como funciona | Atende ao 2.2.2 por | Consequências |
|---|---|---|---|
| A. Controle para parar ou ocultar a cena | Mantém a cena acompanhando a rolagem. Um botão de texto (`Button quiet`, componente existente) junto à área da cena, nunca sobre ela (IN-03), para o movimento e mostra o pôster; acionado de novo, retoma. A escolha vale para o resto da visita | Mecanismo de parar/ocultar | Preserva a resposta b do briefing. Acrescenta um elemento interativo e um rótulo ao Method: muda a ordem de foco da UX §7.5 e exige texto de interface (rascunho de tom a aprovar). É proposta de interface que exige aprovação. Peso desprezível. Estados do botão, do Design System |
| B. Gatilho único com duração limitada | A cena deixa de acompanhar a rolagem. Na primeira entrada da área na tela, o volume evolui uma vez, do primeiro ao último estado, e para no estado final. Cada transição entre estados dura `motion.duration.slow`, com `motion.ease.standard`, em sequência; o total é (número de estados − 1) × `motion.duration.slow`. Com cinco estados, 2,4 s (valor derivado, não token). Se o C-11 levar o total acima de cinco segundos, cada transição usa `motion.duration.normal`. Ao rolar de volta, permanece no estado final | Movimento que dura menos de cinco segundos | Sem elemento de interface novo e sem mudança da UX. Diverge da resposta b do briefing (cena acompanhando a rolagem) e torna a 3D06-07 inaplicável; exige confirmação do usuário. Custo de execução menor: no máximo 2,4–5 s de quadros, depois nenhum. A troca pôster → cena (seção 9) e o carregamento (3D06-03) continuam iguais |
| C. Descartar a cena viva | O Method mostra só o pôster, em todos os casos | Ausência de movimento | Sem risco de acessibilidade nem custo de execução. A evolução de estudo a edifício deixa de ser percebida como processo. A biblioteca 3D passaria a servir só para gerar o pôster na Etapa 07 (3D06-06). Avaliar se isso justifica manter a dependência (contexto mestre, seção 30: "criar dependências desnecessárias") ou se o pôster deve ser produzido de outra forma, com nova decisão |
| D. Sustentar que o critério não se aplica | Manter a cena como na versão 0.2, sem controle | — | **Não recomendada.** Contraria a orientação do W3C citada acima; um auditor tende a registrar falha de nível A. Lighthouse não detecta esse critério, então a nota 100 de acessibilidade não serviria de evidência |

Na versão 0.3, o autor recomendou a opção B. **Escolha do usuário (2026-12-09): opção A**, que preserva a cena acompanhando a rolagem, como na resposta b do briefing, e acrescenta um controle visível fora da cena. Como o controle altera a interface (novo elemento focável no Method, novo texto, nova posição na ordem de foco), a proposta da seção 9.2 dependia da revisão do usuário. **Aprovada em 2026-12-09 (3D06-08).**

**Efeitos da opção A sobre decisões já tomadas:** 3D06-01, 3D06-03, 3D06-05, 3D06-06 e 3D06-07 continuam valendo sem mudança. No 3D06-04, o controle não acrescenta código 3D nem asset, e parar a cena reduz o custo de execução a zero. A IN-01 continua respeitada.

### 9.2 Controle "Parar animação" (3D06-08, opção A)

**Estado: aprovada pelo usuário em 2026-12-09 (3D06-08)**, incluindo texto, posição, comportamento, uso por teclado e o passo adicional na ordem de foco da UX §7.5. Os textos "Parar animação" e "Retomar animação" são textos de interface aprovados.

#### 9.2.1 O que é

| Item | Especificação |
|---|---|
| Função | Parar o movimento da cena viva e ocultá-la, mostrando o pôster no mesmo lugar; acionado de novo, restaurar a cena viva. Mecanismo de "parar ou ocultar" do WCAG 2.2.2 |
| Componente | `Button`, variante `quiet` (`design-system.md` §4.1), sem componente novo. É o uso previsto para `quiet` ("abrir ou fechar algo"). Sem ícone (`IconButton` retirado, UX04-13) |
| Elemento | Botão nativo da página, não link: age na página e não navega (`design-system.md` §4.1) |
| Quando existe | **Enquanto a cena for elegível** (seção 1, convenções), esteja ela em movimento ou parada pela pessoa. Com a cena parada, o controle continua exibido como "Retomar animação". Sem cena elegível (abaixo de lg, toque, reduced motion, sem WebGL, economia de dados, falha, perda de contexto, sem JavaScript, ou perda de elegibilidade durante a visualização), há só o pôster, e o controle não é exibido, para não haver controle sem efeito (A-1) |
| Origem do estado | `features/method/`: o estado "em movimento / parado" pertence à feature e é passado à entrada lazy de `three/`, que mostra a cena ou o pôster. O componente `Button` só recebe rótulo e ação (D16; ADR-015) |

#### 9.2.2 Texto (aprovado em 2026-12-09)

| Estado | Rótulo visível | Nome acessível |
|---|---|---|
| Cena em movimento | "Parar animação" | Igual ao rótulo visível (WCAG 2.5.3) |
| Cena parada (pôster visível) | "Retomar animação" | Igual ao rótulo visível |

- O rótulo descreve a ação que o botão vai executar (`design-system.md` §7.6).
- O estado é comunicado só pela troca do rótulo, sem um estado de alternância adicional, para que leitores de tela não anunciem a mesma informação duas vezes.
- A alternativa apresentada na versão 0.4 ("Ocultar volume" / "Mostrar volume") não foi adotada.

#### 9.2.3 Posição

| Item | Especificação |
|---|---|
| Lugar | **No topo da coluna da cena, acima da área da cena**, alinhado ao início dela (A-3, opção b). Nunca sobre a cena nem sobre o pôster (IN-03; UX04-12) |
| Espaço reservado | Em ≥ `breakpoint.lg`, a linha do controle reserva **a altura real do controle com o tamanho de texto e o espaçamento em uso**, nunca menos que `space.12` (DS03-02), esteja o controle exibido ou não. Com texto ampliado ou espaçamento de texto alterado, a linha vazia e a linha com o controle medem o mesmo, e o rótulo não é cortado (WCAG 1.4.4 e 1.4.12; A-6, N-3). Assim, a troca pôster ↔ cena com o controle nunca desloca o layout, em qualquer tamanho de texto (CLS 0, seção 11.2). **Enquanto o controle não estiver ativo, a reserva não recebe foco e não é anunciada por leitor de tela** (N-3). A forma de medir a altura é da Etapa 07 |
| Visibilidade | Sempre visível enquanto a cena for elegível, sem depender de hover ou foco |
| Disponível antes do movimento | A troca pôster → cena e a exibição do controle acontecem juntas e só com a área fora da tela (seção 9). **Na rolagem para baixo**, como a linha do controle fica acima da área, o controle entra na tela antes do topo da área, isto é, antes de o movimento começar, e é alcançável por Tab antes do movimento (A-3). Na rolagem para cima, o movimento pode começar antes de o controle estar visível; o controle já existe e é alcançável por Tab e por Shift+Tab (limite aceito, seção 17; N-2) |
| Superfície e foco | Sobre `color.surface.subtle`. Texto do `Button quiet` em `color.text.primary` (`design-system.md` §5.2): **13,50:1** sobre `color.surface.subtle`, calculado pela fórmula da WCAG 2.2 com os valores aprovados (`#22221F` sobre `#EEECE6`), igual nos estados normal, hover e ativo, que só acrescentam sublinhado (`design-system.md` §5.2 e §6). Nenhum estado `disabled` é usado (A-5). Anel de foco `color.focus.ring` (6,12:1 sobre `subtle`, `design-system.md` §10) com `focus.ring.width` e `focus.ring.offset`. Estados de hover, foco e ativo do Design System; nenhum estilo próprio |
| Alvo | Altura mínima `space.12` (48 px, DS03-02), acima do mínimo do WCAG 2.5.8 |

#### 9.2.4 Comportamento

| Situação | Comportamento |
|---|---|
| Ativar "Parar animação" | A cena é substituída pelo pôster imediatamente, sem transição (duração `0ms`, como sob reduced motion). O rótulo passa a "Retomar animação". O foco permanece no botão. Nenhuma outra parte da página muda |
| Rolagem com a cena parada | O pôster fica estático. A lista e o motion de G-07 não mudam |
| Ativar "Retomar animação" | A cena viva volta no estado correspondente à posição atual da rolagem, sem transição. O rótulo volta a "Parar animação". O foco permanece no botão. A mudança instantânea de estado é aceitável porque decorre de ação intencional da pessoa |
| Duração da escolha | Vale para a **aba** enquanto o site estiver aberto nela: ao rolar para longe e voltar ao Method e ao ir a uma página de projeto e voltar, pelo link ou pelo histórico. Perde-se ao recarregar ou fechar a aba; outra aba começa com a cena em movimento. **O estado fica só na memória da página; nenhum armazenamento do navegador é usado, nem permanente nem de sessão.** Nada vai para cookie nem para o servidor, e a escolha não é dado do visitante (A-10, N-4). Pressupõe a navegação interna no cliente, requisito da Etapa 07 (3D06-09) |
| Perda de elegibilidade durante a visualização | Regra única (A-2): largura abaixo de `breakpoint.lg` (inclusive por zoom do navegador), perda do ponteiro fino, reduced motion ativado, preferência de economia de dados ligada durante a visita (quando exposta pelo navegador; N-5), falha ou perda de contexto. Em todos os casos: a cena vira pôster (seção 10), o controle deixa de ser exibido e, se o controle estava com foco, o foco vai para o H2 do Method. Em ≥ lg, a linha reservada mantém a altura (N-3). **A cena não volta na mesma visualização da página**, mesmo que a condição se reverta (largura de volta a ≥ lg, ponteiro fino de volta, reduced motion ou economia de dados desligados); ela pode voltar no próximo carregamento, pelas regras normais (3D06-03) (A-2, A-9). A perda de elegibilidade também se mantém ao ir a uma página de projeto e voltar pela navegação interna, porque a visualização da página continua (seção 1; N-4) |
| Volta à página principal com a cena parada | Ao voltar de uma página de projeto, pelo link ou pelo histórico, com a escolha de parar ativa: aparece o pôster, com o controle "Retomar animação" visível. A cena só é recriada se a pessoa acionar "Retomar animação", a partir do estado em memória e da rolagem atual, sem baixar o pacote 3D de novo, porque a navegação acontece no cliente (3D06-09). Se a cena tiver perdido a elegibilidade antes da ida, ela não volta (regra de perda de elegibilidade). |
| Foco no H2 | O H2 do Method é alvo de foco programático, fora da ordem de Tab, e fica inteiramente abaixo do cabeçalho persistente, como os headings de destino das âncoras e do menu (UX §7.2 e §8.1). Mover o foco para o H2 rola a página até ele, tirando a pessoa do ponto em que estava; esse salto é aceito como efeito de um evento raro (A-7) |
| Anúncio | Sem região de status adicional. O novo nome acessível do botão, que mantém o foco, é o retorno da ação; anúncios extras seriam ruído numa seção editorial |

#### 9.2.5 Teclado e ordem de foco

| Item | Especificação |
|---|---|
| Alcance | Por Tab, como qualquer botão nativo. Ativação por Enter e Espaço. Nenhum atalho de teclado próprio. Esc não tem função |
| Foco visível | Sempre, com o anel do Design System (WCAG 2.4.7) |
| Foco não encoberto | Ao receber foco por Tab, a rolagem que acompanha o foco desconta a altura do cabeçalho persistente (WCAG 2.4.11; `motion-architecture.md` §5) |
| A cena | Continua fora da ordem de foco (princípio 4) |
| Ordem no documento | No Method: H2 → lista de etapas → controle → área da cena → link opcional para `#contato` (A-4). A ordem do documento segue a leitura visual em ≥ lg: coluna da lista à esquerda; coluna da cena à direita, com o controle no topo; linha do link abaixo das duas colunas |
| Mudança na ordem de foco da página principal (UX §7.5) | Entre o item 5 (links de cada projeto) e o item 6 (link do Method para contato), entra o controle "Parar animação" / "Retomar animação", **só enquanto a cena for elegível** (UXA-01). Sem cena elegível, a ordem de foco da UX §7.5 fica como aprovada |
| Leitores de tela | A cena é ignorada; o controle aparece na ordem de leitura logo depois da lista, com nome que diz o que faz. Quem não vê a cena encontra um controle de animação; o efeito é inofensivo e o nome é autoexplicativo |

#### 9.2.6 O que a proposta altera em documentos aprovados

Aprovado pelo usuário em 2026-12-09 (3D06-08) e registrado em `claude/governance/APPROVED_DECISIONS.md` como acréscimo, sem reescrever os textos aprovados:

- **UX (`ux-architecture.md` §7.5):** mais um passo na ordem de foco, condicionado à cena elegível (acréscimo UXA-01). Nenhuma mudança de seções, conteúdo, ordem ou superfícies.
- **Design System:** nenhuma mudança. É um uso novo de `Button quiet`, dentro da variante existente. Sem componente, variante ou token novo.
- **Conteúdo:** dois textos de interface, "Parar animação" e "Retomar animação", aprovados com a 3D06-08. Entram no modelo de conteúdo dos textos de Método na implementação (`ux-architecture.md` §9.4).

## 10. Política de exibição e fallback (3D06-01)

| Condição | O que aparece |
|---|---|
| ≥ `breakpoint.lg`, ponteiro fino, sem reduced motion, WebGL disponível e sem preferência de economia de dados do navegador (quando exposta) | Cena viva |
| ≥ `breakpoint.lg` em qualquer outro caso (toque, reduced motion, sem WebGL, economia de dados, falha ou perda de contexto) | Pôster na área da cena |
| Abaixo de `breakpoint.lg` | Pôster depois da lista, em uma coluna (3D06-B, b: quadro estático em telas pequenas) |
| Sem JavaScript | Pôster (é uma imagem comum no HTML do servidor) |
| Perda de elegibilidade durante a visualização (largura abaixo de lg, inclusive por zoom; perda do ponteiro fino; reduced motion ativado; economia de dados ligada; falha; perda de contexto) | Pôster imediatamente, sem transição (`motion-architecture.md`, O-2); controle removido; foco no H2 se o controle tinha foco (seção 9.2.4). A cena não volta na mesma visualização da página, mesmo que a condição se reverta (A-2, A-9, N-5) |
| Cena parada pela pessoa ("Parar animação", seção 9.2) | Pôster na área da cena; a cena continua elegível e o controle continua exibido como "Retomar animação", até a pessoa retomar, recarregar ou fechar a aba (A-1, A-10) |

O controle "Parar animação" (seção 9.2) existe enquanto a cena for elegível, isto é, depois de exibida no lugar do pôster ao menos uma vez (seção 1): em movimento (primeira linha desta tabela) ou parada pela pessoa (última linha). Em nenhum outro caso (N-1).

Critério de "telas pequenas e toque" para o 3D: `breakpoint.lg` mais o tipo de ponteiro, sem token novo. Fecha, para a camada 3D, a lacuna de limiar apontada na análise de prontidão; a Etapa 07 confirma o mesmo critério para o motion.

O pôster é decorativo: texto alternativo vazio, proporção reservada, carregamento sob demanda e tamanhos responsivos (seção 11).

## 11. Carregamento e orçamento (IN-04; AG-02b)

Números propostos com justificativa. O usuário aceitou o orçamento como proposta da Etapa 06 (3D06-04, 2026-12-09), sujeito à confirmação de versões e dependências na Etapa 07 e à medição real na Etapa 08 (ADR-010). Nenhum valor desta seção é resultado medido. Dispositivo de referência para os limites de execução: desktop intermediário com GPU integrada.

### 11.1 Estratégia de carregamento (3D06-03)

| Item | Estratégia |
|---|---|
| Carregamento inicial | Nenhum código, modelo, textura ou imagem 3D. A primeira tela não muda com a existência do 3D |
| Quando carregar a cena | Somente se a política da seção 10 permitir cena viva, **e** depois que a camada de motion terminar de carregar (MO05-07), **e** quando a área da cena estiver a cerca de uma altura de tela de distância |
| Ordem | GSAP primeiro, 3D depois: os dois pacotes nunca disputam o mesmo momento ocioso. A cena depende do progresso, que depende da camada de motion |
| O que carregar | Um pacote separado com a biblioteca 3D, o renderizador React e o código da cena, pela entrada lazy de `three/`. Drei só com os utilitários estritamente usados |
| Preparação | Materiais compilados e a sombra calculada antes da área entrar na tela, com a cena ainda oculta, para que a primeira renderização visível não gere tarefa longa |
| Pôster | Imagem no HTML, carregada sob demanda ao se aproximar da tela, com tamanhos responsivos; nunca prioritária |
| Sob reduced motion, toque ou abaixo de lg | O pacote 3D não é carregado; só o pôster |

### 11.2 Orçamento

| Item | Proposta | Justificativa |
|---|---|---|
| 3D no carregamento inicial | 0 KB | Princípio 8; LCP e TBT da primeira tela intactos |
| Pacote 3D (biblioteca 3D + renderizador React + utilitários usados + cena), comprimido | ≤ 220 KB | Estimativa: biblioteca 3D cerca de 160–175 KB, que é pouco reduzível por eliminação de código; renderizador React cerca de 40–50 KB; código da cena ≤ 10 KB. Confirmar com as versões fixadas na Etapa 07 |
| Modelos | 0 KB | Geometria procedural de massas e planos (volume abstrato) |
| Texturas e mapas de ambiente | 0 KB | Materiais foscos sem textura (seção 6) |
| Pôster | ≤ 60 KB no maior tamanho renderizado; formato moderno com alternativa | Imagem de baixa complexidade (superfícies lisas); abaixo da dobra |
| Chamadas de desenho por quadro | ≤ 30 | Poucas massas e planos; margem para os estados |
| Triângulos | ≤ 20 mil | Formas ortogonais; valor muito acima do necessário, como teto |
| Densidade de pixels | Limitada a 1,5 | Telas de alta densidade sem custo de preenchimento desproporcional |
| Renderização | Sob demanda: só quando o progresso da rolagem muda e a cena está em movimento. Zero quadros com a cena parada pela pessoa, com a área fora da tela, com a aba oculta ou com o menu aberto | Sem custo contínuo de GPU nem de bateria; coerente com o princípio 5 |
| Tempo por quadro renderizado | ≤ 16,7 ms (60 quadros por segundo) no dispositivo de referência | Rolagem sem trancos |
| LCP | Não se espera impacto no LCP inicial; **a verificar na Etapa 08** | O 3D fica fora do carregamento inicial e abaixo da dobra, e o pôster tem carregamento sob demanda. A ausência de impacto é expectativa da especificação, não resultado: a Etapa 08 confirma por medição, inclusive em telas pequenas, onde o pôster fica mais perto da primeira tela |
| CLS | 0 atribuído ao 3D | Área com proporção reservada; pôster e cena no mesmo espaço |
| INP | p75 ≤ 200 ms mantido com o 3D ativo | Limiar "bom" do Core Web Vitals; carregamento ocioso e compilação antecipada evitam tarefa longa durante interação |
| Contextos WebGL | 1 | Uma cena e canvas local (3D06-B, d) |

### 11.3 Limite conhecido da medição

Com o gatilho por proximidade, uma execução do Lighthouse sem rolagem não carrega o 3D. A nota do Lighthouse não mede, portanto, o custo da cena. A Etapa 08 mede o pacote, o INP, as tarefas longas e o tempo por quadro com rolagem real até o Method.

## 12. Falhas e degradação

| Situação | Comportamento |
|---|---|
| WebGL indisponível | Pôster; o pacote 3D não é carregado se a detecção ocorrer antes |
| Falha ao carregar o pacote | Pôster; nenhuma nova tentativa automática na mesma visita |
| Erro durante a renderização | Pôster, contido na área da cena; o resto da página não é afetado (D13) |
| Perda do contexto gráfico | Pôster; sem nova tentativa automática na mesma visita |
| Console | Nenhum erro ou aviso emitido pela cena em funcionamento normal (Best Practices 100, ADR-010). Falhas tratadas são registradas sem erro não tratado |
| Progresso indisponível (camada de motion não carregou) | A cena não é montada; fica o pôster |
| Qualquer falha com a cena elegível | Regra de perda de elegibilidade (seção 9.2.4): pôster, controle removido, foco no H2 se o controle tinha foco, linha reservada com a altura mantida, sem retorno na mesma visualização |

## 13. Organização por camada

Somente responsabilidades, conforme `architecture-base.md`, seções 4.3 e 5.4 (D5, D15, D17). Sem código nem APIs.

| Camada | Responsabilidade |
|---|---|
| `three/` | Canvas local, cena "volume do método", luzes, materiais e detecção de WebGL e de perda de contexto. Exporta só a entrada lazy e client-only, que recebe o progresso e mostra o pôster recebido em caso de falha |
| `features/method/` | Composição da seção (lista, área da cena e linha do controle), pôster, política de exibição da seção 10 (largura, ponteiro, economia de dados), montagem da cena pela entrada lazy e estado "em movimento / parado" do controle da seção 9.2, que é composto com o `Button quiet` de `components/` |
| `features/method/motion/` | Fonte do progresso, sobre a primitiva de `motion/` |
| `motion/` | Inalterado: carregamento do GSAP e primitivas (`motion-architecture.md`, seção 8) |
| `lib/accessibility/` | Preferência de reduced motion, consumida pela feature e por `three/` (D15) |
| `lib/design-tokens/` | Cores e duração de suavização lidas por `three/` e por `features/method/motion/` (ADR-015) |
| `app/` | Nenhum canvas persistente e nenhum import de `three/` (3D06-B, d). A permissão da D17 fica sem uso na v1 |
| `features/hero` e demais | Nenhum 3D |

## 14. Dependências para outras etapas

| Etapa | O que segue |
|---|---|
| 07 — Implementação | **Requisito (3D06-09): navegação interna no cliente**, inclusive na volta pelo histórico: todos os links internos usam o componente `<Link>` do Next.js (App Router, ADR-001) e nada força recarga do documento. Se não puder ser cumprido, a decisão volta ao usuário antes da implementação do controle "Parar animação" (condição 4 do aceite, seção 19). Implementar as seções 4 a 13; confirmar o critério de exibição (lg + ponteiro) também para o motion; lista mínima de utilitários Drei e R-6 (`exactOptionalPropertyTypes` com os tipos 3D); verificação de cor por amostra (seção 6); gerar o pôster a partir da própria cena no estado final (3D06-06), asset do projeto sem requisito do escritório; regra de lint que impeça imports de bibliotecas 3D fora de `three/` (D5); medir a altura real da linha do controle e mantê-la fora do foco e da leitura enquanto o controle não estiver ativo (seção 9.2.3; N-3); verificar se a linha do controle pode deixar de ser reservada quando a falta de cena elegível já é conhecida no carregamento (toque, reduced motion, sem WebGL, economia de dados, sem JavaScript), evitando o espaço vazio de 48 px acima do pôster sem prejudicar o CLS 0 (observação da seção 16.6) |
| 08 — Performance | Medir o orçamento da seção 11.2 com rolagem real (seção 11.3): pacote, INP, tarefas longas, tempo por quadro, CLS e peso do pôster. Verificar que não há impacto no LCP inicial, inclusive em telas pequenas (seção 11.2) |
| 09 — QA | Testar cena viva, pôster abaixo de lg, toque, reduced motion (ativado e desativado durante a sessão), sem JavaScript, sem WebGL, perda de contexto, ausência de foco e de captura de ponteiro na cena, rolagem nos dois sentidos. **WCAG 2.2.2, 2.3.1, teclado e zoom: seção 14.1** |
| Conteúdo | Nenhum requisito novo: o volume é abstrato. O número de estados depende do C-11 (agente 00, AG-06) |

### 14.1 Critérios de QA — WCAG 2.2.2, 2.3.1, teclado e zoom (Etapa 09)

Conforme as seções 4 e 9.2. Verificação manual, só com teclado e com leitor de tela: o Lighthouse e os verificadores automáticos não testam o SC 2.2.2 nem o 2.3.1.

1. **Na rolagem para baixo:** o controle está presente e alcançável por Tab antes de o movimento começar (A-3, a) e, com o controle no topo da coluna da cena, está visível quando o movimento começa (A-3, b). Verificar inclusive em 1366 × 768 (N-2).
2. Ao ser acionado por clique, Enter ou Espaço, o controle para o movimento de imediato e mostra o pôster.
3. Com a cena parada, a rolagem não produz nenhum movimento até a pessoa retomar.
4. O rótulo visível e o nome acessível coincidem e trocam entre "Parar animação" e "Retomar animação".
5. O foco permanece no controle depois de acioná-lo, com anel visível, e nunca fica sob o cabeçalho.
6. O controle existe enquanto a cena for elegível, em movimento ("Parar animação") ou parada pela pessoa ("Retomar animação"), e não aparece sem cena elegível (telas pequenas, toque, reduced motion, sem WebGL, sem JavaScript, falha) (A-1).
7. Na perda de elegibilidade durante a visualização (zoom ou redimensionamento abaixo de lg, perda do ponteiro fino, reduced motion ativado, economia de dados ligada, falha), a cena vira pôster, o controle some e, se tinha foco, o foco vai para o H2 do Method, sem ficar sob o cabeçalho. A cena não volta na mesma visualização, nem com a condição revertida ou o reduced motion desativado (A-2, A-7, A-9, N-5).
8. A ordem de foco é a da seção 9.2.5: H2 → lista → controle → cena (fora do foco) → link, com o controle entre os links de projeto e o link do Method; o link fica abaixo das duas colunas em ≥ lg (A-4).
9. A troca pôster ↔ cena com o controle não causa deslocamento de layout, com o texto em tamanho padrão e com texto ampliado a 200% ou espaçamento de texto alterado; enquanto o controle não está ativo, a linha reservada não recebe foco e não é anunciada por leitor de tela (N-3).
10. A escolha de parar vale na aba durante a navegação interna (principal → projeto → voltar, pelo link e pelo histórico) e se perde ao recarregar ou fechar a aba; o estado fica só na memória da página, sem cookie e sem armazenamento do navegador, nem permanente nem de sessão. A perda de elegibilidade também se mantém nessa navegação: depois de perdida, a cena não volta ao retornar à página principal na mesma visualização. Ao voltar com a cena parada, aparece o pôster com "Retomar animação" visível; a cena só é recriada ao retomar, sem novo download do pacote 3D (A-10, N-1, N-4, 3D06-09).
11. **Na rolagem para baixo:** nenhum movimento decorativo fica em paralelo à lista por mais de cinco segundos sem que o controle esteja presente e alcançável; com o controle no topo da coluna, ele está visível quando o movimento começa (A-3, N-2).
12. Sob reduced motion, inclusive quando ativado durante a sessão, a seção mostra só o pôster, sem controle.
13. Contraste do rótulo do controle ≥ 4,5:1 sobre `color.surface.subtle` em todos os estados (esperado 13,50:1) e anel de foco ≥ 3:1 (A-5).
14. Com zoom de texto a 200% e com espaçamento de texto alterado, o rótulo do controle não é cortado e a linha cresce (A-6).
15. Uma rolagem rápida para cima e para baixo sobre a cena, gravada e analisada com ferramenta de detecção de flashes (por exemplo, PEAT ou Harding), não gera flash acima dos limites do WCAG 2.3.1 (A-8).
16. Leitores de tela (VoiceOver + Safari; NVDA + Chrome ou Firefox): o controle é lido como botão com o nome atual, sem estado "pressionado"; registrar se o novo nome é anunciado após a ativação; canvas e pôster não aparecem na navegação virtual.
17. **Na rolagem para cima** (por exemplo, depois da âncora `#contato`, do menu ou da navegação até Estúdio): o controle está presente, é alcançável por Tab e por Shift+Tab a partir do link de contato e fica visível assim que a pessoa continua rolando para cima. O movimento pode começar antes de o controle estar visível; esse é o limite aceito da seção 17 (N-2).

## 15. Propostas e decisões do usuário

Nenhum token novo (TC-NN) e nenhum ADR novo. Decisões do usuário em 2026-12-09, registradas em `claude/governance/APPROVED_DECISIONS.md`. Nenhuma decisão constitui o aceite do gate.

| ID | Proposta | Decisão do usuário (2026-12-09) |
|---|---|---|
| 3D06-01 | Política de exibição: cena viva só em ≥ lg com ponteiro fino, sem reduced motion, com WebGL e sem economia de dados; pôster nos demais casos, inclusive abaixo de lg | **Aprovada** pela recomendação |
| 3D06-02 | Nomeação das cores dos materiais | **Decidida:** tokens semânticos existentes (`color.surface.canvas`, `color.surface.raised`, `color.text.primary`), sem TC-04, sem tokens novos e sem valores de cor novos; `color.text.primary` na sombra documentado como mapeamento semântico (seção 6.1). A recomendação anterior (aliases por TC-04) não foi adotada |
| 3D06-03 | Carregamento depois do GSAP, com navegador ocioso e seção próxima | **Aprovada** pela recomendação |
| 3D06-04 | Orçamento da seção 11.2 | **Aceita como proposta**, sujeita às Etapas 07 e 08 |
| 3D06-05 | Nenhum shader customizado na v1 | **Aprovada** |
| 3D06-06 | Pôster gerado a partir da cena na Etapa 07 | **Aprovada** pela recomendação |
| 3D06-07 | Suavização com `motion.duration.fast` | **Aprovada.** Continua aplicável com a opção A de 3D06-08 |
| 3D06-08 | Conformidade da cena viva com o WCAG 2.2.2 (seção 9.1) | **Aprovada: opção A**, com o controle "Parar animação" da seção 9.2. Ajustada em 2026-12-09 pelas correções da revisão independente: controle no topo da coluna da cena; existe enquanto a cena for elegível; perda de elegibilidade sem retorno na mesma visualização; escolha válida na aba, sem persistência além dela; link abaixo das duas colunas; ordem H2 → lista → controle → cena → link (seção 16.5) |
| 3D06-09 | Modelo de navegação interna (seção 17, ponto 1) | **Aprovada: opção (a)** em 2026-12-10. Navegação interna no cliente, inclusive na volta pelo histórico, como requisito da Etapa 07: `<Link>` em todos os links internos, sem forçar recarga. Habilita a segunda parte do N-1 e o N-4 |

## 16. Critérios de aceite (verificáveis por leitura)

- [x] Cada gancho da Etapa 06 na UX §14 tem decisão registrada, com motivo e fallback sem 3D (seção 3).
- [x] R-5 confirmada, com motivo (seção 9); shaders decididos (seção 8; 3D06-05).
- [x] Orçamento e estratégia de carregamento registrados com valores mensuráveis e justificativa, aceitos como proposta (seção 11; IN-04; 3D06-04).
- [x] Nenhum 3D no carregamento inicial nem na primeira tela; ausência de impacto no LCP inicial tratada como expectativa a verificar na Etapa 08 (seções 3 e 11.2).
- [x] Nenhum texto sobre render e nenhum texto na cena; o controle fica fora da cena (princípio 2; IN-03; seção 9.2.3).
- [x] Sem pinning, sem rolagem segurada, sem movimento contínuo ou em laço (princípios 3 e 5; seção 9).
- [x] Movimento da cena com mecanismo de parar ou ocultar especificado para o WCAG 2.2.2, nível A (seções 9.1 e 9.2). *Especificação conforme na revisão 16.4; interface aprovada pelo usuário (3D06-08).*
- [x] Controle especificado com texto, comportamento, teclado, foco e ordem de foco (seção 9.2).
- [x] Reduced motion, telas pequenas, toque, sem JavaScript e sem WebGL com comportamento definido (seções 10 e 12).
- [x] Cena decorativa: sem foco, sem captura de ponteiro, ignorada por tecnologias assistivas (princípio 4).
- [x] Nenhuma cor fora da paleta e nenhum valor de motion fora dos tokens; mapeamento semântico de cores documentado (seções 6, 6.1, 9 e 9.2); parâmetros de cena declarados como tais (IN-02).
- [x] Fronteiras D5, D13, D15, D16 e D17 respeitadas (seção 13); nenhuma biblioteca fora do ADR-007.
- [x] Nenhuma decisão de código, API, versão ou configuração.
- [x] Critérios de QA do WCAG 2.2.2 e de teclado (seção 14.1).
- [x] Revisão do agente 06 registrada (seção 16.1).
- [x] Revisões do agente 07 registradas (seções 16.2, 16.3 e 16.4).
- [x] Revisão de acessibilidade independente registrada (seção 16.5).
- [x] Achados A-1 a A-11 da revisão independente tratados conforme a decisão do usuário (seção 16.5). *Correções aplicadas na versão 0.7; conferência pendente em sessão independente.*
- [x] Propostas 3D06-01 a 3D06-08 decididas pelo usuário (seção 15).
- [x] Proposta de interface da seção 9.2 revisada e aprovada pelo usuário (3D06-08, 2026-12-09).
- [x] Correções da versão 0.7 conferidas em sessão independente (seção 16.6).
- [x] Segunda parte do N-1 e N-4 decididas pelo usuário (3D06-09, 2026-12-10) e aplicadas.
- [x] O usuário aceita o gate "Performance validada" (2026-12-10, com condições; seção 19).

### 16.1 Revisão de orçamento e carregamento (2026-12-09)

**Revisor:** Performance Agent (`docs/agents/06-performance-agent.md`), coordenado pelo Project Orchestrator, conforme AG-02b e IN-04. **Objeto:** seções 9 a 12 da versão 0.1. **Resultado:** conforme, sem bloqueio, após duas correções (P6-C1 e P6-C2, aplicadas na versão 0.2), com três observações. É revisão de estratégia e de valores propostos, sem medição. Não é o aceite do gate.

| Verificação | Resultado | Evidência |
|---|---|---|
| 3D fora do caminho crítico (Lazy 3D, ADR-010) | Conforme | Seção 11.1: 0 KB inicial; pacote separado; gatilho por ociosidade e proximidade |
| Primeira tela e LCP | Conforme | G-02 descartado (seção 3); Method abaixo da dobra; nenhum asset 3D inicial |
| CLS | Conforme | Proporção reservada; pôster e cena no mesmo espaço; troca só fora da tela (seção 9) |
| INP e tarefas longas | Conforme, após P6-C1 | Compilação e sombra antes da entrada na tela; carregamentos de GSAP e 3D em momentos distintos |
| Custo contínuo | Conforme | Renderização sob demanda; zero quadros fora da tela, com aba oculta ou com o menu aberto; sem movimento autônomo |
| Peso de assets | Conforme | 0 KB de modelos, texturas e HDR; pôster ≤ 60 KB, sob demanda |
| Dispositivos sem a cena | Conforme | Toque, telas pequenas, reduced motion e economia de dados não baixam o pacote 3D |
| Valores mensuráveis e justificados (IN-04) | Conforme, após P6-C2 | Tabela da seção 11.2 |

**Correção P6-C1 (aplicada):** a versão 0.1 permitia que o pacote 3D e o GSAP fossem pedidos no mesmo momento ocioso. A seção 11.1 passou a exigir a ordem "GSAP primeiro, 3D depois" e a preparação antecipada de materiais e sombra.  
**Correção P6-C2 (aplicada):** a versão 0.1 não tinha meta de INP nem tempo por quadro. Acrescentados INP p75 ≤ 200 ms e ≤ 16,7 ms por quadro, com o dispositivo de referência.

**Observação P6-1 (Etapa 07):** o teto de 220 KB é estimativa. Se, com as versões fixadas, o pacote passar do teto, o caso volta ao usuário como ajuste de 3D06-04 antes de qualquer outra medida.  
**Observação P6-2 (Etapa 08):** o Lighthouse não exercita a cena (seção 11.3). A medição precisa de rolagem real até o Method, com registro de desempenho.  
**Observação P6-3 (Etapas 07 e 08):** o pôster em telas pequenas acrescenta uma imagem abaixo da dobra. Com carregamento sob demanda e tamanhos responsivos, não se espera efeito no LCP; confirmar o peso real e o LCP na Etapa 08. *(Redação ajustada na versão 0.3; ver C-5 na seção 16.3.)*

### 16.2 Revisão de coerência (2026-12-09, versão 0.1)

**Revisor:** Technical Review Agent (`docs/agents/07-technical-review-agent.md`), coordenado pelo Project Orchestrator. **Objeto:** este documento na versão 0.1, com as correções P6-C1 e P6-C2. **Resultado registrado na época:** conforme, após duas correções de redação (C-1 e C-2, aplicadas na versão 0.2, sem mudar decisão), com quatro observações. **Parcialmente superada pela seção 16.3**, que encontrou uma não conformidade de acessibilidade não detectada aqui. Mantida como registro.

| Verificação | Resultado | Evidência |
|---|---|---|
| Ganchos G-02 e G-08 com decisão, motivo e fallback | Conforme | Seção 3 |
| ADR-007, D5 e D17: 3D só em `three/`, entrada lazy, `app/` sem 3D | Conforme | Seção 13 |
| D13: falha não bloqueia | Conforme | Seção 12 |
| D15: reduced motion em `lib/accessibility/` | Conforme | Seções 10 e 13 |
| D11: shaders decididos | Conforme | Seção 8 (proposta 3D06-05) |
| ADR-015 e IN-02: cores e motion por tokens, pela ponte | Conforme, com O-1 | Seções 6 e 9: só tokens existentes; câmera, luz e material como parâmetros de cena |
| UX04-11, UX04-12 e IN-03 | Conforme | Method em `subtle`; área própria; nenhum texto na cena nem sobre ela |
| `motion-architecture.md` e IN-01 | Conforme, após C-1 | Sem pinning; cena acompanha a rolagem sem segurá-la; G-07 inalterado; GSAP carregado como MO05-07 |
| MO05-B (g): telas pequenas e toque sem cena controlada pela rolagem | Conforme | Seção 10: pôster |
| AG-02b e IN-04 | Conforme | Seções 11 e 16.1 |
| Nenhuma decisão de código, API ou versão | Conforme | Responsabilidades e comportamento, sem nomes de funções, props ou configuração. "Drei", "WebGL" e "ScrollTrigger" nomeiam tecnologias já registradas, sem desenho de interface |

**Correção C-1 (aplicada):** a versão 0.1 dizia que a área da cena "acompanha a leitura" sem definir posição; a leitura admitia comportamento sticky, próximo de pinning. A seção 4 passou a dizer que a área fica no fluxo normal, sem ser fixa nem "grudada".  
**Correção C-2 (aplicada):** a versão 0.1 não dizia o que acontece se a cena ficar pronta com a área visível. Acrescentada a troca pôster → cena só fora da tela (seção 9).

**Observação O-1 (decisão do usuário):** usar `color.text.primary` e tokens de superfície como cor de material é semanticamente impreciso, mas não cria valor novo. *Desenvolvida na seção 6.1 da versão 0.3.*  
**Observação O-2 (Etapa 07):** a distribuição de colunas entre lista e cena, e a proporção 4:5, devem ser conferidas com o conteúdo real do C-11; mudança de proporção dentro da grade não exige nova decisão.  
**Observação O-3 (conteúdo):** o número de estados acompanha o número de etapas do C-11. Com menos de três etapas, a evolução perde sentido; nesse caso o G-08 volta ao usuário.  
**Observação O-4 (risco):** a revisão foi feita pelo mesmo assistente que redigiu o documento; não há segundo revisor independente.

### 16.3 Nova revisão de coerência (2026-12-09, versão 0.3)

**Revisor:** Technical Review Agent (`docs/agents/07-technical-review-agent.md`), coordenado pelo Project Orchestrator, a pedido do usuário. **Objeto:** este documento na versão 0.3 e a própria revisão da seção 16.2. **Resultado:** a revisão anterior deixou passar uma não conformidade de acessibilidade (NC-1). A versão 0.3 corrige a afirmação incorreta e apresenta opções compatíveis, mas **a NC-1 continua aberta até a decisão 3D06-08** e impede recomendar o aceite do gate antes dessa decisão. As demais verificações estão conformes, após as correções C-3 a C-5. A revisão não é o aceite do gate e não escolhe opção.

**Revisão da revisão 16.2.** A verificação "MO05-B / IN-01" considerou só a rolagem sequestrada e o pinning. Não confrontou a cena com o SC 2.2.2 e aceitou sem evidência a afirmação do princípio 5 da versão 0.2 ("atende ao WCAG 2.2.2 sem controle de pausa"). O checklist do agente 07 inclui Acessibilidade e Motion, e esse cruzamento deveria ter sido feito. Causa: a premissa "sem movimento autônomo" foi tratada como equivalente a "não começa automaticamente", o que a orientação do W3C não sustenta.

| Verificação | Resultado | Evidência |
|---|---|---|
| WCAG 2.2.2 (nível A) | **Não conforme, aberto (NC-1)** | Seção 9.1: o início por rolagem conta como automático, segundo o Understanding 2.2.2; a duração pode passar de cinco segundos; a cena fica em paralelo com a lista; não é essencial. Reduced motion não basta para o 2.2.2 |
| Opções apresentadas sem decisão implícita | Conforme | Seção 9.1: opções A a D com consequências; recomendação marcada como "não é decisão"; nenhum controle acrescentado; 3D06-08 pendente |
| Opções dentro das decisões aprovadas | Conforme | A usa `Button quiet` (inventário aprovado) e fica fora da área da cena (IN-03), mas muda a UX §7.5, o que está declarado como proposta de interface. B usa só tokens existentes (`motion.duration.slow`, `motion.duration.normal`, `motion.ease.standard`); 2,4 s é valor derivado, não token; diverge da resposta b do briefing, o que está declarado. C conflita com a regra de dependências desnecessárias, o que está declarado |
| WCAG 2.3.3 (nível AAA) | Conforme | A troca da cena pelo pôster sob reduced motion desativa a animação disparada por interação (seção 10) |
| Critérios de QA da Etapa 09 | Conforme | Seção 14: verificação do 2.2.2 por opção |
| Cores (3D06-02) | Conforme | Seção 6.1: sombra esclarecida como tom `neutral.900` com opacidade de parâmetro de cena, o mesmo tom das sombras aprovadas da interface; opções A e B com consequências; nenhum valor novo; TC-04 não criada |
| LCP (orçamento) | Conforme, após C-4 | Seção 11.2: "não se espera impacto no LCP inicial; a verificar na Etapa 08" |
| Decisões do usuário refletidas | Conforme | Seção 15: 3D06-01, 3D06-03 a 3D06-07 aprovadas; 3D06-04 como proposta sujeita às Etapas 07 e 08; 3D06-07 condicionada à cena por rolagem |
| Demais verificações da seção 16.2 | Conforme | Sem mudança de substância fora das seções 2, 4, 6, 9, 11, 14 e 15 |

**Não conformidade NC-1 (aberta):** a cena viva que acompanha a rolagem não atende ao WCAG 2.2.2 sem um mecanismo de parar ou ocultar, ou sem limitar o movimento a até cinco segundos. A correção depende de decisão do usuário (3D06-08, opções A, B ou C). A opção D não corrige a NC.  
**Correção C-3 (aplicada):** o princípio 5 afirmava conformidade com o 2.2.2; passou a remeter à seção 9.1 e à 3D06-08. A seção 4 e o critério de aceite correspondente foram ajustados.  
**Correção C-4 (aplicada):** "LCP sem efeito" substituído por expectativa a verificar na Etapa 08 (seção 11.2).  
**Correção C-5 (aplicada):** a observação P6-3 dizia "não afeta LCP"; passou a "não se espera efeito no LCP; confirmar na Etapa 08", coerente com C-4.

**Observação O-5 (Etapa 09):** o Lighthouse e os verificadores automáticos não detectam o SC 2.2.2. A conformidade precisa de verificação manual, conforme a seção 14.  
**Observação O-6 (decisão do usuário):** se a escolha for a opção B, a 3D06-07 fica sem aplicação, e as seções 9 e 10 devem ser reescritas para a animação por gatilho único antes do gate. Se for a A, a proposta de interface (posição, rótulo e ordem de foco) precisa ser detalhada e aprovada antes do gate.  
**Observação O-7 (risco):** como na seção 16.2, a revisão foi feita pelo mesmo assistente que redigiu o documento, e a falha da primeira revisão mostra o limite desse arranjo. O usuário pode pedir revisão independente de acessibilidade.

### 16.4 Revisão de WCAG 2.2.2 e teclado (2026-12-09, versão 0.4)

**Revisor:** Technical Review Agent (`docs/agents/07-technical-review-agent.md`), coordenado pelo Project Orchestrator, a pedido do usuário. **Objeto:** seções 2, 9.1, 9.2, 10, 12, 13 e 14.1 da versão 0.4, mais o mapeamento de cores da seção 6.1. **Foco:** WCAG 2.2.2 e teclado. **Resultado:** a especificação do controle corrige a NC-1 da seção 16.3, depois de três correções (C-6 a C-8, aplicadas nesta versão sem mudar decisão), com quatro observações. A correção só vale depois que o usuário aprovar a proposta de interface (seção 9.2). Se ela for recusada, a NC-1 volta a ficar aberta. A revisão não é o aceite do gate, não aprova a interface e não faz escolhas visuais.

| Verificação | Critério | Resultado | Evidência |
|---|---|---|---|
| Mecanismo de parar ou ocultar | 2.2.2 (A) | Conforme | Seção 9.2.4: "Parar animação" substitui a cena pelo pôster de imediato; com a cena parada, a rolagem não gera movimento |
| Mecanismo disponível antes do movimento | 2.2.2 (A) | Conforme, após C-6 | Seção 9.2.3: o controle aparece junto com a cena, e a troca só acontece fora da tela |
| Mecanismo visível e descobrível | 2.2.2 (A) | Conforme | Seção 9.2.3: sempre visível enquanto há cena viva, sem depender de hover ou foco, logo abaixo da cena |
| Escopo do mecanismo | 2.2.2 (A) | Conforme | A cena é o único movimento contínuo ligado à rolagem no site. Os reveals de DOM duram até 720 ms (`motion-architecture.md` §4.6), abaixo de cinco segundos |
| Operável por teclado, sem armadilha | 2.1.1 e 2.1.2 (A) | Conforme | Seção 9.2.5: botão nativo, Tab, Enter e Espaço; nenhum atalho; o foco não fica preso |
| Ordem de foco coerente | 2.4.3 (A) | Conforme | Seção 9.2.5: ordem do documento igual à leitura visual; o passo novo, condicionado à cena viva, fica entre os itens 5 e 6 da UX §7.5 |
| Foco visível e não encoberto | 2.4.7 (AA) e 2.4.11 (AA) | Conforme | Anel do Design System sobre `subtle`; desconto da altura do cabeçalho |
| Nome, função e valor | 4.1.2 (A) | Conforme, após C-7 | Botão nativo; o estado vai no próprio nome ("Parar"/"Retomar"), sem estado de alternância redundante |
| Rótulo no nome acessível | 2.5.3 (A) | Conforme | Seção 9.2.2: nome acessível igual ao rótulo visível |
| Tamanho do alvo | 2.5.8 (AA) | Conforme | `space.12` (48 px), DS03-02 |
| Nenhuma mudança de contexto ao acionar | 3.2.2 (A) | Conforme | Seção 9.2.4: só a área da cena muda; o foco fica no botão; nenhuma navegação |
| Perda de foco quando o controle some | 2.4.3 (A) | Conforme, após C-8 | Seções 9.2.4 e 12: foco no H2 do Method se o controle tinha foco |
| Sem deslocamento de layout | — (CLS, ADR-010) | Conforme | Seção 9.2.3: linha do controle com altura reservada |
| Controle sem efeito | Boa prática | Conforme | Seção 9.2.1: o controle não é exibido sem cena viva |
| Animação a partir de interação | 2.3.3 (AAA) | Conforme | Reduced motion → pôster (seção 10); o controle também atende a quem não ativou a preferência |
| Decisões e camadas | D16, ADR-015, IN-03, UX04-12, UX04-13 | Conforme | `Button quiet` existente, sem componente nem ícone; estado na feature; controle fora da cena; nenhum token novo |
| Cores (3D06-02) | ADR-015; IN-02 | Conforme | Seção 6.1: tokens existentes, mapeamento documentado, nenhuma cor nova nem TC |

**Correção C-6 (aplicada):** o primeiro rascunho do controle dizia apenas "junto à área da cena". Explicitado que o controle aparece junto com a troca pôster → cena, que só acontece fora da tela, e que portanto já está presente quando o movimento pode começar.  
**Correção C-7 (aplicada):** o rascunho previa rótulo que muda e, ao mesmo tempo, estado de alternância. Para evitar anúncio duplicado e conflito de leitura ("Retomar animação, pressionado"), ficou só a troca de rótulo, que é o padrão recomendado para controles de pausar e retomar. O critério de QA da versão 0.3 que falava em "estado exposto" foi ajustado.  
**Correção C-8 (aplicada):** o rascunho não dizia para onde vai o foco se o controle sumir com foco (reduced motion ativado ou falha). Acrescentado o foco no H2 do Method (seções 9.2.4 e 12).

**Observação O-8 (decisão do usuário):** o texto do controle é rascunho de interface. A escolha entre "Parar animação" e "Ocultar volume" é do usuário; a revisão técnica não opina sobre tom. As duas opções atendem aos critérios.   *Resolvida em 2026-12-09: o usuário aprovou "Parar animação" / "Retomar animação".*
**Observação O-9 (UX):** o controle acrescenta um passo à ordem de foco aprovada da UX §7.5. O registro deve ser feito como acréscimo, no aceite, sem reescrever o `ux-architecture.md`.  
**Observação O-10 (Etapa 09):** a verificação do 2.2.2 e do teclado é manual (seção 14.1). Convém incluir pelo menos um leitor de tela em desktop, porque a cena só existe em ≥ lg com ponteiro fino.  
**Observação O-11 (risco):** como nas revisões anteriores, esta foi feita pelo mesmo assistente que redigiu o documento. A falha registrada na seção 16.3 reforça a recomendação de uma revisão de acessibilidade independente antes da Etapa 09.

**Estado da NC-1 (seção 16.3):** corrigida na especificação. A condição se cumpriu em 2026-12-09, com a aprovação da seção 9.2 pelo usuário (3D06-08). A verificação real fica para a Etapa 09 (seção 14.1).

### 16.5 Revisão de acessibilidade independente (2026-12-09, versão 0.5)

**Revisor:** sessão independente, sem o histórico da sessão que redigiu este documento, a pedido do usuário (recomendação O-11 da seção 16.4). **Objeto:** `3d-architecture.md` versão 0.5. **Método:** leitura; as revisões 16.x foram lidas só depois da análise. **Veredito do revisor:** conforme com ressalvas. Nenhum achado bloqueante; quatro problemas importantes e uma lacuna importante a corrigir no texto antes da implementação; seis recomendações. Registro transcrito pelo Project Orchestrator; a classificação "corrigir agora / adiar" e as correções propostas são do autor do documento e **não estão aplicadas** até decisão do usuário. A revisão não é o aceite do gate.

#### Achados do revisor

| ID | Critério WCAG | Nível | Severidade | Seção | Problema (resumo) |
|---|---|---|---|---|---|
| A-1 | 2.2.2; 2.4.3 | A | Importante | 9.2.1, 10, 14.1 (item 6) × 9.2.4 | "Só enquanto houver cena viva" e a seção 10 fazem o controle sumir quando a pessoa para a cena (pôster), o que contradiz o "Retomar animação" da 9.2.4 |
| A-2 | 2.4.3; 2.2.2; 1.4.10 | A / AA | Importante | 10, 9.2.4, 12 | Nada define o que acontece se a largura cair abaixo de lg (zoom de 200%, redimensionamento) ou o tipo de ponteiro mudar com a página aberta, nem se a cena volta quando a condição se reverte |
| A-3 | 2.2.2 (descoberta do mecanismo) | A | Importante | 9.2.3, 9 ("Início e fim"), 14.1 (itens 1 e 11) | O movimento começa quando o topo da área entra na tela, mas o controle fica abaixo de uma área 4:5 alta. O movimento começa com o controle fora da tela, e os itens 1 e 11 da 14.1 são impossíveis de cumprir pela geometria. Não é falha do WCAG (o mecanismo existe e é alcançável), mas é falha do critério de QA |
| A-4 | 2.4.3; 1.3.2 | A | Importante (lacuna) | 4, 9.2.5 | Em ≥ lg, a posição visual do link opcional para `#contato` não está definida; a ordem "controle → link" pode ir contra a leitura visual |
| A-5 | 1.4.3; 1.4.11 | AA | Importante (lacuna) | 9.2.3 | Contraste do texto do `Button quiet` sobre `color.surface.subtle` não citado |
| A-6 | 1.4.4; 1.4.12 | AA | Recomendação | 9.2.3 | "Altura reservada igual a `space.12`" pode ser lida como altura fixa e cortar texto ampliado |
| A-7 | 2.4.3; 2.4.11 | A / AA | Recomendação | 9.2.4, 12 | O H2 como alvo de foco programático não está especificado, e o salto de rolagem não está registrado |
| A-8 | 2.3.1 | A | Recomendação | 4, 7 | "Visibilidade" admite elementos que ligam e desligam; uma rolagem rápida poderia alternar áreas grandes mais de três vezes por segundo |
| A-9 | 2.3.3 | AAA | Recomendação | 9.2.4, 10, 11.1 | Não está definido o que acontece se o reduced motion for desativado durante a sessão |
| A-10 | 2.2.2 | A | Recomendação | 9.2.4 | "Enquanto a página principal estiver aberta" é ambíguo com a navegação interna (principal → projeto → voltar) |
| A-11 | — (editorial) | — | Recomendação | 9.2.6, 11.2 | A 9.2.6 ainda trata os textos como rascunho; a 11.2 ainda cita as opções B e D de 3D06-08 |

**Sem problemas, segundo o revisor:** 2.1.1 e 2.1.2; 4.1.2 (rótulo que muda, sem estado de alternância, sem região de status); 2.5.8; 1.1.1 e 1.3.1 (cena ilustrativa, canvas oculto, pôster com `alt` vazio); 2.4.7.

**Divergências com as revisões 16.x:**
- **16.4, "visível e descobrível":** discordância parcial, por causa do A-3.
- **16.4, "controle sem efeito":** não viu a contradição do A-1.
- **16.4, "ordem de foco coerente":** se apoia numa posição de link não definida (A-4).
- **Concordância:** com 2.3.3, 2.5.8, 4.1.2, C-7 e a leitura conservadora do 2.2.2 na 9.1.
- **Pontos não tratados por nenhuma revisão 16.x:** 2.3.1, contraste do texto do controle, zoom e redimensionamento, altura fixa, desativação do reduced motion e persistência na navegação interna.

**Verificações manuais propostas para a Etapa 09:** transcritas como acréscimo à seção 14.1 quando as correções forem aplicadas: teclado, leitores de tela (VoiceOver + Safari; NVDA + Chrome/Firefox), reduced motion ativado e desativado, zoom de 200% e espaçamento de texto, geometria em 1366 × 768, contraste em todos os estados, teste de flashes (PEAT ou Harding), estados de fallback e CLS.

#### Classificação e correções propostas (não aplicadas)

| ID | Classificação | Correção proposta | Exige decisão do usuário? |
|---|---|---|---|
| A-1 | Corrigir agora | Definir "cena elegível" = condições da primeira linha da seção 10 satisfeitas e cena carregada, esteja ela **em movimento ou parada pela pessoa**. O controle existe enquanto a cena é elegível; parado pela pessoa, mostra o pôster e "Retomar animação". Corrigir 9.2.1, seção 10 e item 6 da 14.1 | Não: corrige contradição sem mudar o comportamento aprovado na 9.2.4 |
| A-2 | Corrigir agora | Regra única de perda de elegibilidade durante a visita. Largura abaixo de lg (inclusive por zoom), perda do ponteiro fino, reduced motion ativado, falha ou perda de contexto têm o mesmo efeito: pôster, controle removido e, se o controle tinha foco, foco no H2. A linha reservada se mantém em ≥ lg. **A cena não volta sozinha na mesma visualização da página**, mesmo que a condição se reverta; volta no próximo carregamento | Sim: detalha comportamento de 3D06-01 e 3D06-08 |
| A-3 | Corrigir agora | (a) Reescrever os itens 1 e 11 da 14.1: "o controle está presente e alcançável por Tab antes de o movimento começar". (b) Recomendado: mover o controle para o **topo da coluna da cena**, acima da área. A área começa a se mover quando seu topo entra na tela, e então o controle já entrou. Com (b), os itens da 14.1 passam a ser "o controle está visível quando o movimento começa" | Sim para (b): muda a posição aprovada em 3D06-08. (a) se aplica em qualquer caso |
| A-4 | Corrigir agora | Em ≥ lg, o link opcional para `#contato` fica numa linha própria **abaixo das duas colunas**, alinhado ao início da coluna da lista. Ordem do documento: H2 → lista → controle → área da cena → link, com (b) do A-3; ou H2 → lista → área da cena → controle → link, sem (b). Nos dois casos a ordem segue a leitura visual (coluna esquerda, coluna direita, linha de baixo) | Sim: fixa a composição do Method |
| A-5 | Corrigir agora | Citar na 9.2.3: texto do `Button quiet` em `color.text.primary` sobre `color.surface.subtle`, **13,50:1** (calculado pela fórmula da WCAG 2.2 com os valores aprovados), igual em todos os estados (hover e ativo só sublinham, `design-system.md` §5.2 e §6). Anel de foco: 6,12:1 (§10). Nenhum estado `disabled` é usado | Não: só documenta valores existentes |
| A-6 | Corrigir agora | "Altura **mínima** reservada (`space.12`); a linha cresce com o conteúdo (texto ampliado, espaçamento de texto)" | Não |
| A-7 | Corrigir agora | O H2 do Method é alvo de foco programático, fora da ordem de Tab, não encoberto pelo cabeçalho, como já ocorre nos headings de destino das âncoras e do menu (UX §7.2 e §8.1). O salto de rolagem até o H2 fica registrado como efeito aceito de um evento raro | Não |
| A-8 | Corrigir agora | Mudanças de visibilidade no volume sempre graduais (escala ou opacidade proporcionais ao progresso), nunca liga/desliga. Acrescentar o WCAG 2.3.1 à 14.1, com o teste de flashes. Motivo: nível A, custo nulo agora e difícil de corrigir depois do modelo pronto | Não |
| A-9 | Corrigir agora (dentro do A-2) | Desativar o reduced motion durante a visita não traz a cena de volta na mesma visualização da página (regra do A-2). No próximo carregamento valem as regras normais (3D06-03) | Sim, junto com o A-2 |
| A-10 | Corrigir agora | A escolha de parar vale para a aba enquanto o site estiver aberto, inclusive ao ir a uma página de projeto e voltar, pelo link ou pelo histórico. Perde-se ao recarregar ou abrir nova aba. Sem armazenamento persistente. A forma de manter o estado é da Etapa 07 | Sim: amplia "enquanto a página principal estiver aberta", aprovado em 3D06-08 |
| A-11 | Corrigir agora | 9.2.6: textos como aprovados (3D06-08). 11.2, "Renderização": só o progresso da rolagem, sem citar as opções B e D | Não |

Nenhum item foi classificado como "adiar para a Etapa 07/09". Todos são de texto, baratos agora e caros depois do código. A verificação real é da Etapa 09 em qualquer caso.

#### Decisão do usuário e aplicação (2026-12-09)

O usuário aprovou as correções de A-1 a A-11 como propostas, com estas escolhas: A-2 e A-9 sem retorno da cena na mesma visualização; A-3 com as opções (b) e (a); A-4 com o link numa linha própria abaixo das duas colunas e ordem H2 → lista → controle → cena → link; A-10 com a escolha válida na aba durante a navegação interna, perdida ao fechar ou recarregar, sem cookie nem armazenamento permanente. Correções aplicadas na versão 0.7, nas seções 1 (convenções), 4, 9, 9.2.1, 9.2.3, 9.2.4, 9.2.5, 9.2.6, 10, 11.2, 12, 14, 14.1 e 15. **Por decisão do usuário, a conferência dessas correções não foi feita nesta sessão**: fica para uma sessão de revisão independente.

### 16.6 Conferência independente das correções (2026-12-09, versão 0.7)

**Revisor:** sessão independente, sem o histórico da sessão que redigiu o documento, a pedido do usuário. **Objeto:** `3d-architecture.md` 0.7. **Veredito:** pode aceitar com ressalvas, sem bloqueio. A conferência não é o aceite do gate. Texto do revisor transcrito exatamente como entregue pelo usuário em 2026-12-10; só os níveis de título foram rebaixados dois níveis para caber nesta seção.

Segue a conferência completa.

Li a versão 0.7 inteira do `3d-architecture.md`, a seção 16.5 e as entradas 3D06-08, 3D06-08.1, UXA-01 e UXA-01.1 do `APPROVED_DECISIONS.md`. Também comparei a ordem de foco com a UX §7.5 e recalculei o contraste do controle pela fórmula da WCAG 2.2: #22221F sobre #EEECE6 dá 13,50:1, como o documento diz.

**Resultado:** 10 dos 11 achados foram resolvidos. O A-3 ficou parcial. Não há bloqueio de acessibilidade, mas há cinco problemas novos ou restantes, todos de texto.

#### 1. Situação de cada achado

| Achado | Resolvido? | Seção | Observação |
| ------ | ---------- | ----- | ---------- |
| A-1 | sim | 1, 9.2.1, 10, 14.1 (item 6) | O controle continua na tela com a cena parada pela pessoa, mostrando "Retomar animação". Sobrou um detalhe na definição de "cena elegível" (N-1). |
| A-2 | sim | 9.2.4, 10, 12, 14.1 (item 7) | Há uma regra única de perda de elegibilidade, sem retorno na mesma visualização. Ela cobre zoom, redimensionamento, perda do ponteiro fino, reduced motion, falha e perda de contexto. Falta só a economia de dados ligada durante a visita (N-5). |
| A-3 | **parcial** | 9, 9.2.3, 14.1 (itens 1 e 11) | Para quem rola para baixo, funciona: o controle está acima da área e entra na tela antes dela. Para quem rola para cima, não: a cena começa a se mover com o controle fora da tela (N-2). Os itens 1 e 11 e a frase da seção 9 só valem rolando para baixo. |
| A-4 | sim | 4, 9.2.5, 14.1 (item 8) | O link fica numa linha abaixo das duas colunas, alinhado à coluna da lista. A ordem H2 → lista → controle → cena → link segue a leitura visual (coluna da esquerda, coluna da direita, linha de baixo). Também bate com os itens 5 e 6 da UX §7.5. |
| A-5 | sim | 9.2.3, 14.1 (item 13) | O contraste do rótulo (13,50:1) confere e é o mesmo nos estados normal, hover e ativo. O anel de foco tem 6,12:1 sobre a superfície `subtle` (`design-system.md`). Nenhum estado `disabled` é usado. |
| A-6 | sim, com ressalva | 9.2.3, 14.1 (item 14) | A altura da linha agora é mínima e cresce com o texto. Isso enfraquece a frase "nunca desloca o layout" (N-3). |
| A-7 | sim | 9.2.4 | O H2 recebe foco programático, fica fora da ordem de Tab e não fica sob o cabeçalho, como os headings de destino das âncoras. O salto de rolagem está registrado como efeito aceito. |
| A-8 | sim | 4, 14.1 (item 15) | As mudanças do volume são sempre graduais e nada aparece ou some de uma vez. A seção 14.1 inclui o WCAG 2.3.1 e o teste de flashes. |
| A-9 | sim | 9.2.4, 10, 14 | Coberto pela regra do A-2: desligar o reduced motion não traz a cena de volta na mesma visualização. Os testes da Etapa 09 incluem ligar e desligar a preferência. |
| A-10 | sim, com ressalva | 1, 9.2.4, 14.1 (item 10) | O alcance ficou claro: a escolha vale na aba durante a navegação interna e se perde ao recarregar ou fechar. O termo "armazenamento permanente" ainda deixa uma porta aberta (N-4). |
| A-11 | sim | 9.2.6, 11.2 | A seção 9.2.6 trata os textos como aprovados, e a 11.2 não cita mais as opções B e D. Os usos de "cena viva" que sobram nas seções 9.1 e 16.4 são registro histórico e estão corretos. |

#### 2. Problemas novos ou restantes

##### N-1: "Cena elegível" inclui uma cena que ainda não apareceu

- **Severidade:** menor. É incoerência de texto entre seções.
- **Seções:** 1 (convenções), 9.2.1, 9.2.3, 10 (último parágrafo) e 12.
- **Problema:**
  - A seção 1 define a cena elegível como "cena carregada".
  - A seção 9.2.3, porém, diz que o controle aparece junto com a troca do pôster pela cena. Essa troca pode esperar a área da cena sair da tela (seção 9).
  - Entre carregar e aparecer, a cena já é elegível e o controle ainda não aparece. Isso contradiz a 9.2.1 e o último parágrafo da seção 10, que dizem "o controle existe enquanto a cena for elegível".
  - A própria seção 12 já separa as duas coisas ("elegível já exibida").
  - Falta ainda dizer o que acontece ao voltar de uma página de projeto com a cena parada. Não está dito se a cena carrega de novo para o "Retomar animação" aparecer, ou se o controle aparece sem carregar a cena. A seção 11.1 só carrega a cena quando a política permite cena viva.
- **Correção sugerida:**
  - Definir a cena elegível como "cena carregada e já exibida no lugar do pôster ao menos uma vez nesta visualização, esteja em movimento ou parada pela pessoa".
  - Acrescentar à 9.2.4 uma linha para a volta à página principal com a cena parada. Ela deve dizer se o controle "Retomar animação" aparece e quando o pacote 3D é carregado.

##### N-2: Rolando para cima, a cena se move antes de o controle aparecer

- **Severidade:** importante para o QA. Não é falha do WCAG: o controle existe e é acessível por Tab, então o 2.2.2 continua atendido.
- **Seções:** 9 ("Início e fim"), 9.2.3 ("Disponível antes do movimento") e 14.1 (itens 1 e 11).
- **Problema:**
  - Isso acontece quando a pessoa chega ao Method vindo de baixo, por exemplo depois de usar a âncora `#contato`, o menu ou a navegação até Estúdio, e então rola para cima.
  - Nessa direção, a área entra pelo alto da tela. O progresso começa a mudar quando a base da área desce abaixo do terço superior da tela.
  - Em 1366 × 768, com a área 4:5 em torno de 625 px de altura, o topo da área ainda está uns 370 px acima da tela nesse momento. O controle, que fica acima da área, está uns 420 px fora da tela.
  - A cena se move por algumas centenas de pixels de rolagem antes de o controle aparecer.
  - Nessa direção, os itens 1 e 11 da 14.1 e a frase da seção 9 ("o controle entra na tela antes de o movimento começar") continuam impossíveis de cumprir. É o mesmo tipo de problema que o A-3 apontava, agora no outro sentido.
- **Correção sugerida:**
  - Restringir a frase da seção 9, a linha "Disponível antes do movimento" da 9.2.3 e os itens 1 e 11 da 14.1 à rolagem para baixo.
  - Acrescentar à 14.1 um item próprio para a rolagem para cima. Ele deve exigir que o controle esteja presente, acessível por Tab e por Shift+Tab a partir do link de contato, e visível assim que a pessoa continuar rolando.
  - Registrar na seção 17 o limite aceito: na rolagem para cima, o movimento começa antes de o controle estar visível.
  - Alternativa, que exige decisão sua: só iniciar o progresso quando o controle estiver na tela. Isso muda a 3D06-08.1, por isso não recomendo nesta etapa.

##### N-3: A altura mínima pode deslocar o layout com texto ampliado

- **Severidade:** menor.
- **Seções:** 9.2.3 ("Espaço reservado") e 11.2 (CLS).
- **Problema:**
  - Com o texto ampliado ou com espaçamento de texto alterado, o botão pode passar de `space.12`. Enquanto o controle não aparece, a linha reservada tem só a altura mínima de 48 px, então ela cresce quando o controle surge.
  - Se a troca acontecer com a área acima da tela, depois que a pessoa já passou pelo Method, tudo abaixo da linha se desloca, inclusive o conteúdo visível.
  - A ancoragem de rolagem dos navegadores costuma compensar isso, mas não em todos.
  - A frase "a troca pôster ↔ cena com o controle nunca desloca o layout (CLS 0)" deixa de ser garantida.
- **Correção sugerida (escolha uma):**
  - Reservar a linha com a altura que o rótulo do controle terá, e não com o mínimo, para que a linha vazia e a linha com o controle meçam o mesmo em qualquer tamanho de texto.
  - Ou trocar "nunca desloca" por "não desloca com o texto em tamanho padrão" e registrar o caso do texto ampliado como limite conhecido. O item 9 da 14.1 continua verificando o caso padrão.

##### N-4: "Armazenamento permanente" não exclui o armazenamento da sessão do navegador

- **Severidade:** menor.
- **Seções:** 9.2.4 ("Duração da escolha"), 14.1 (item 10) e 17 (risco 10). Afeta também a 3D06-08.1.
- **Problema:**
  - O texto proíbe cookie e "armazenamento permanente".
  - O armazenamento da sessão do navegador não é permanente, mas sobrevive ao recarregar. Usá-lo cumpriria a letra do texto e contrariaria "perde-se ao recarregar".
  - Além disso, a seção 1 define a "visualização da página" como contínua durante a navegação interna. Por isso a perda de elegibilidade também precisa continuar valendo quando a pessoa vai a uma página de projeto e volta. O risco 10 só cita a escolha de parar.
- **Correção sugerida:**
  - Escrever "o estado fica só na memória da página; nenhum armazenamento do navegador é usado, nem permanente nem de sessão".
  - Ampliar o risco 10 e o item 10 da 14.1 para incluir a perda de elegibilidade durante a navegação interna.

##### N-5: Duas omissões pequenas

- **Severidade:** menor.
- **Seções:** 9.2.4, 10 e 14.1 (item 7), e a linha 3D06-08 do `APPROVED_DECISIONS.md`.
- **Problema:**
  - **(a)** A regra de perda de elegibilidade não cita a economia de dados ligada durante a visita, que é uma das condições da primeira linha da seção 10. Não está dito se ligá-la com a cena ativa a transforma em pôster.
  - **(b)** No `APPROVED_DECISIONS.md`, a linha original da 3D06-08 ainda diz "exibido só enquanto há cena viva, com linha de altura reservada", sem nota remetendo à 3D06-08.1.
    - As notas da linha só cobrem a posição e a duração da escolha.
    - O conteúdo correto está na 3D06-08.1, mas quem ler só a linha original encontra o comportamento antigo do A-1 e da altura fixa.
- **Correção sugerida:**
  - (a) Incluir a economia de dados na regra única, ou registrar que ela só vale no carregamento.
  - (b) Acrescentar à 3D06-08 a nota "(existência e altura da linha ajustadas por 3D06-08.1)", no mesmo formato das notas que já existem, sem reescrever a linha.

##### Observação, que não é defeito

Com o controle no topo, quem usa tela ampla sem cena elegível desde o início vê um espaço vazio de 48 px acima do pôster. Isso vale para toque, reduced motion e quem está sem JavaScript. O pôster fica desalinhado do início da lista, o que é efeito visual previsível da opção (b) do A-3. Convém confirmar na composição da Etapa 07. Não afeta a acessibilidade.

#### 3. Veredito

**Pode aceitar o gate "Performance validada", com ressalvas.** Não há achado bloqueante:

- O mecanismo do WCAG 2.2.2 existe, é acessível e está especificado de forma coerente.
- Contraste, foco visível e não encoberto, teclado, ordem de leitura, 2.3.1, 2.3.3 e o alcance da escolha estão resolvidos.
- O que sobra é texto e critério de QA, não decisão de acessibilidade.

**Recomendação:** corrigir pelo menos N-2 e N-1 antes do aceite. São mudanças de texto baratas, e evitam que a Etapa 09 receba critérios impossíveis de cumprir ou ambíguos. N-3 a N-5 podem ser corrigidos agora ou registrados como riscos na seção 17. Se preferir aceitar sem mudanças, registre N-2 a N-5 como riscos.

Esta conferência também é só de leitura e não substitui o teste manual da Etapa 09 (seção 14.1). O aceite do gate é decisão sua.

#### Tratamento decidido pelo usuário (2026-12-10)

Nota do Project Orchestrator, fora do texto do revisor. Passo 0: os documentos aprovados não determinam se a ida a uma página de projeto acontece no cliente ou recarrega o documento (`ux-architecture.md` §4: "a implementação das rotas é da Etapa 07"; `motion-architecture.md` §6, G-05, e MO05-01: "suporte do framework" à View Transitions API, com corte seco como alternativa, e volta pelo botão do navegador com "rolagem restaurada"; ADR-001 fixa Next.js com App Router, sem tratar do modelo de navegação). Sem confirmação de navegação no cliente, seguiu-se a ramificação conservadora definida pelo usuário.

| ID | Tratamento |
|---|---|
| N-1 | **Definição aplicada** (seção 1, seção 10, seção 12). A segunda parte (volta à página principal com a cena parada: pôster com 'Retomar animação' visível; a cena só é recriada ao retomar, sem novo download do pacote 3D) **decidida em 2026-12-10 (3D06-09) e aplicada na 9.2.4** |
| N-2 | **Aplicado:** seção 9, 9.2.3 e itens 1 e 11 da 14.1 restritos à rolagem para baixo; item 17 da 14.1; limite na seção 17. Alternativa que mudaria a 3D06-08.1 não adotada |
| N-3 | **Aplicado:** altura real do controle em qualquer tamanho de texto; reserva fora do foco e da leitura enquanto o controle não estiver ativo (9.2.3, item 9 da 14.1, seção 14) |
| N-4 | **Aguarda decisão** (seção 17): frase sobre armazenamento, risco 10 e item 10 da 14.1 sem alteração |
| N-5 | **Aplicado:** (a) economia de dados na regra única (9.2.4, 10, item 7 da 14.1); (b) nota na linha 3D06-08 de `APPROVED_DECISIONS.md` |
| Observação | **Registrada para a Etapa 07** (seção 14) |

As correções da versão 0.8 não foram conferidas por sessão independente.

**Decisão de 2026-12-10:** o usuário escolheu a opção (a) da seção 17 (3D06-09). A segunda parte do N-1 e o N-4 foram aplicados na versão 0.9, sem conferência independente.

## 17. Pontos para o aprovador

Todos respondidos. Registro mantido: em 2026-12-10 o usuário escolheu a opção (a) do ponto 1 (3D06-09) e aceitou o gate com condições (seção 19).

1. **Navegação interna (segunda parte do N-1 e N-4).** As escolhas do usuário pressupõem que a ida a uma página de projeto e a volta acontecem no cliente, sem recarregar o documento: só assim a cena pode ser reexibida parada, sem novo carregamento do pacote 3D, e o estado pode ficar só na memória da página. Os documentos aprovados não determinam isso (seção 16.6, Passo 0). Se a navegação recarregar o documento, o texto aprovado no A-10 (3D06-08.1: vale na aba durante a navegação interna, perde-se ao recarregar, sem armazenamento) não pode ser cumprido, porque a memória da página se perde na ida. Opções:
   - **(a) Requisito para a Etapa 07 (recomendada):** a navegação entre a página principal e as páginas de projeto acontece no cliente, sem recarregar o documento, inclusive na volta pelo histórico. Com isso, aplicam-se as suas escolhas: "o estado fica só na memória da página; nenhum armazenamento do navegador é usado, nem permanente nem de sessão", e a cena parada é reexibida no quadro em que ficou, sem novo carregamento. Não muda decisão aprovada. Se a Etapa 07 não conseguir cumprir, o caso volta ao usuário.
   - **(b) Armazenamento de sessão da aba:** funciona mesmo com recarga, mas sobrevive ao recarregar, contrariando "perde-se ao recarregar" do A-10; muda a 3D06-08.1. A cena parada teria de ser carregada de novo na volta.
   - **(c) Reduzir o alcance:** a escolha de parar e a perda de elegibilidade valem só enquanto a pessoa fica na página principal; ao ir a um projeto, perdem-se. Muda a 3D06-08.1 e reabre o A-10.
2. Depois da decisão do ponto 1, aceita o gate "Performance validada" da Etapa 06?

**Limite aceito pelo usuário (N-2, 2026-12-10):** na rolagem para cima (por exemplo, depois da âncora `#contato`, do menu ou da navegação até Estúdio), o movimento da cena pode começar antes de o controle "Parar animação" estar visível, porque o controle fica acima da área da cena (3D06-08.1). O controle já existe e é alcançável por Tab e por Shift+Tab, e o WCAG 2.2.2 continua atendido. Verificação: item 17 da seção 14.1.

**Riscos aceitos com o gate (versão final, 2026-12-10):**

1. O teto de 220 KB do pacote 3D é estimativa; se for ultrapassado com as versões fixadas na Etapa 07, volta ao usuário.
2. O Lighthouse não carrega a cena, porque não rola até o Method; a Etapa 08 precisa medir com rolagem real.
3. A ausência de impacto no LCP inicial é expectativa, a verificar na Etapa 08.
4. WCAG 2.2.2, 2.3.1, teclado, zoom e leitores de tela só são verificáveis manualmente (seção 14.1, itens 1 a 16, Etapa 09).
5. Com menos de três etapas no método (C-11), o G-08 perde sentido e volta ao usuário.
6. As cores da cena seguem tokens de interface (3D06-02): se eles mudarem, a cena muda junto.
7. As correções da versão 0.7 foram conferidas em sessão independente (seção 16.6, aceitável com ressalvas); as correções das versões 0.8 e 0.9 não passaram por conferência independente.
8. As revisões são todas documentais, sem teste com usuários nem protótipo; a geometria do controle no topo da coluna (A-3) depende da composição final da Etapa 07.
9. A regra "sem retorno na mesma visualização" (A-2, A-9) privilegia a previsibilidade: quem reduz o zoom de volta para ≥ lg só verá a cena viva ao recarregar.
10. A escolha de parar e a perda de elegibilidade valem para a aba durante a navegação interna (A-10, N-4): dependem da navegação no cliente (3D06-09), com o estado só na memória da página, sem cookie e sem armazenamento do navegador. Se a Etapa 07 não puder cumprir a navegação no cliente, a decisão volta ao usuário antes da implementação do controle.
11. Na rolagem para cima, o movimento começa antes de o controle estar visível (limite aceito do N-2, acima).

## 18. Histórico do documento

| Versão | Data | Alterações |
|---|---|---|
| 0.1 | 2026-12-09 | Proposta inicial a partir de IN-01 a IN-04 e das respostas de briefing 3D06-B: princípios, decisão sobre G-02 e G-08, cena, câmera, materiais, iluminação, shaders, orquestração (R-5), política de exibição, carregamento e orçamento, falhas, organização por camada, dependências e propostas 3D06-01 a 3D06-07. |
| 0.2 | 2026-12-09 | Revisão de orçamento e carregamento (agente 06, seção 16.1) com correções P6-C1 e P6-C2; revisão de coerência (agente 07, seção 16.2) com correções C-1 e C-2. Critérios da seção 16 conferidos. Propostas 3D06 e gate pendentes de decisão do usuário. |
| 0.3 | 2026-12-09 | Decisões do usuário aplicadas: 3D06-01, 3D06-03, 3D06-05, 3D06-06 e 3D06-07 aprovadas; 3D06-04 aceita como proposta sujeita às Etapas 07 e 08. Nova seção 9.1: análise do WCAG 2.2.2 com a orientação do W3C, opções A a D e proposta 3D06-08. Nova seção 6.1: esclarecimento da cor da sombra e opções de nomeação das cores (3D06-02, recomendação revista para aliases por TC-04, não criada). LCP reformulado como expectativa a verificar na Etapa 08. Critérios de QA do 2.2.2 na seção 14. Nova revisão do agente 07 (seção 16.3): NC-1 aberta; correções C-3 a C-5; observações O-5 a O-7. |
| 0.4 | 2026-12-09 | 3D06-02 decidida pelo usuário: tokens semânticos existentes, sem TC-04; seção 6.1 reescrita como mapeamento semântico documentado. 3D06-08: opção A escolhida pelo usuário; nova seção 9.2 com a proposta de interface do controle "Parar animação" (componente, texto, posição, comportamento, teclado, ordem de foco e efeitos em documentos aprovados), pendente de revisão do usuário. Seções 2, 9, 10, 12 e 13 ajustadas; nova seção 14.1 com os critérios de QA do WCAG 2.2.2 e de teclado. Nova revisão do agente 07 (seção 16.4), com correções C-6 a C-8 e observações O-8 a O-11; NC-1 corrigida na especificação, com eficácia condicionada à aprovação da seção 9.2. |
| 0.5 | 2026-12-09 | 3D06-08 aprovada pelo usuário: opção A, com o controle "Parar animação" da seção 9.2 (texto, posição, comportamento, teclado e passo adicional na ordem de foco da UX §7.5). Seções 1, 9.2, 15, 16, 16.4 (O-8 e estado da NC-1) e 17 atualizadas. Todas as propostas 3D06 decididas; gate pendente. |
| 0.6 | 2026-12-09 | Revisão de acessibilidade independente registrada (seção 16.5): achados A-1 a A-11, classificação e correções propostas, não aplicadas. Critérios da seção 16 e pontos da seção 17 atualizados. Especificação das seções 1 a 15 sem mudança de conteúdo. |
| 0.7 | 2026-12-09 | Correções A-1 a A-11 da revisão independente aprovadas pelo usuário e aplicadas: conceito de cena elegível; regra única de perda de elegibilidade sem retorno na mesma visualização; controle no topo da coluna da cena; link abaixo das duas colunas; ordem H2 → lista → controle → cena → link; escolha válida na aba sem persistência além dela; contraste do controle (13,50:1); altura mínima da linha; foco programático no H2; mudanças graduais (2.3.1); redação das seções 9.2.6 e 11.2; seção 14.1 ampliada (itens 1, 6 a 8, 10, 11 e 13 a 16). Conferência pendente em sessão independente. |
| 0.8 | 2026-12-10 | Conferência independente da versão 0.7 registrada na íntegra (seção 16.6). Aplicados: definição de cena elegível (N-1), restrição à rolagem para baixo e item 17 da 14.1 com limite na seção 17 (N-2), altura real da linha fora do foco e da leitura (N-3), economia de dados na regra única (N-5), observação dos 48 px para a Etapa 07. Pendentes de decisão sobre a navegação interna (seção 17): segunda parte do N-1 e N-4. Riscos: 7 atualizado, 11 acrescentado. Refeita a partir da versão 0.7, substituindo a aplicação da rodada anterior. |
| 0.9 | 2026-12-10 | Opção (a) do ponto 1 da seção 17 escolhida pelo usuário (3D06-09): navegação interna no cliente como requisito da Etapa 07 (seção 14). Aplicados a segunda parte do N-1 (volta com a cena parada, 9.2.4, com o significado de "reexibida no quadro em que ficou") e o N-4 (estado só na memória da página, 9.2.4; perda de elegibilidade na navegação interna; item 10 da 14.1; risco 10). Riscos 7 e 10 atualizados. |
| 1.0 | 2026-12-10 | Gate "Performance validada" aceito com condições pelo usuário (G6). Versão 0.9 promovida a 1.0; registro na seção 19. |
| 1.0.1 | 2026-12-10 | Esclarecimento editorial pós-aceite, sem decisão nova: seção 9.2.4, linha "Volta à página principal com a cena parada" (o visível é o pôster, com "Retomar animação"; a cena só é recriada ao retomar); seção 14.1, item 10; seção 16.6, linha do N-1 no quadro de tratamento. Gate G6 não reaberto. |

## 19. Registro do aceite do gate

**Estado: ACEITO COM CONDIÇÕES em 2026-12-10.** A Etapa 06 está concluída e a Etapa 07 está liberada.

| Campo | Valor |
|---|---|
| Aprovador | Usuário, proprietário do projeto |
| Data | 2026-12-10 |
| Resultado | ACEITO com as condições abaixo |
| Condição 1 | O orçamento (seção 11) foi especificado e revisado, mas não medido; a validação real é a da Etapa 08 |
| Condição 2 | O aceite do G-08 só vale se o C-11 confirmar três etapas ou mais no método; caso contrário, a decisão volta ao usuário |
| Condição 3 | A especificação passou por revisão de acessibilidade independente (seção 16.5) e por conferência das correções (seção 16.6), ambas só por leitura e sem teste com usuários. As correções aplicadas nas versões 0.8 e 0.9 não passaram por conferência independente. A verificação real fica para a Etapa 09 (seção 14.1) |
| Condição 4 | A navegação interna no cliente é requisito da Etapa 07 (3D06-09); se não puder ser cumprida, a decisão volta ao usuário antes da implementação do controle "Parar animação" |
| Escopo | Versão 0.9 promovida a 1.0: princípios, ganchos (G-02 descartado, G-08 adotado), cena, câmera, materiais, iluminação, shaders, orquestração e R-5, controle "Parar animação", política de exibição, carregamento e orçamento, falhas, camadas, dependências e critérios de QA. Decisões IN-01 a IN-04, 3D06-B, 3D06-01 a 3D06-09, 3D06-08.1 e complemento, UXA-01 e UXA-01.1. Revisões das seções 16.1 a 16.6 |
| Riscos aceitos com o gate | Os riscos 1 a 11 da seção 17 |
| Segue para outras etapas | Etapa 07: requisito 3D06-09 (navegação no cliente com `<Link>`); teto de 220 KB com as versões reais; medição da altura real da linha do controle (N-3); observação dos 48 px; implementação das seções 4 a 13 e da linha 07 da seção 14. Etapa 08: medição do orçamento com rolagem real (condição 1). Etapa 09: critérios da seção 14.1 (condição 3). Conteúdo: C-11 (condição 2) |
| Limite | A aprovação especifica o 3D; não autoriza código, CSS, configuração, Git nem hooks, que começam na Etapa 07 |
