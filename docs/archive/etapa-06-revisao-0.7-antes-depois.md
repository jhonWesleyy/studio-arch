# Etapa 06 — `3d-architecture.md`: antes (0.6) e depois (0.7)

Material para revisão independente das correções A-1 a A-11 (seção 16.5), aprovadas pelo usuário em 2026-12-09. Arquivo de trabalho, gerado por comparação linha a linha; não é entregável nem registro de aceite. **As correções não foram conferidas pela sessão que as aplicou.**

Decisões aprovadas que motivam as mudanças: `claude/governance/APPROVED_DECISIONS.md`, linhas 3D06-08.1 e UXA-01.1.

Pontos que pedem atenção especial na revisão:

- coerência do termo "cena elegível" (seção 1) com as seções 9.2.1, 10, 12 e 14.1;
- geometria do controle no topo da coluna da cena (seções 4, 9 e 9.2.3) contra o início do movimento;
- ordem H2 → lista → controle → cena → link (seções 4 e 9.2.5) contra a ordem de foco da UX §7.5;
- texto da seção 16.5 e da seção 17 (riscos), que são acréscimos.

## 1. Seção: 1. Status, versão, escopo e fontes

**Antes (0.6):**

```text
**Status:** proposta com 3D06-01 a 3D06-08 decididas; revisão de acessibilidade independente registrada (seção 16.5), com correções propostas ainda não aplicadas; aceite do gate "Performance validada" pendente  
**Versão:** 0.6  
```

**Depois (0.7):**

```text
**Status:** proposta com 3D06-01 a 3D06-08 decididas; correções da revisão independente (seção 16.5) aprovadas pelo usuário e aplicadas, com conferência pendente em sessão independente; aceite do gate "Performance validada" pendente  
**Versão:** 0.7  
```

## 2. Seção: Convenções deste documento

**Antes (0.6):**

_(nada: trecho acrescentado)_

**Depois (0.7):**

```text
- "Cena elegível" = cena carregada, com as condições da primeira linha da seção 10 satisfeitas desde o carregamento da página, **esteja em movimento ou parada pela pessoa** (seção 9.2). Deixa de ser elegível pelas causas da seção 10 e não volta a sê-lo na mesma visualização da página (A-1, A-2).
- "Visualização da página" = a página principal desde que foi carregada até ser recarregada ou fechada; voltar a ela pela navegação interna da mesma aba não inicia uma nova visualização.
```

## 3. Seção: 4. Cena única: "Volume do método" (`features/method`)

**Antes (0.6):**

```text
| Composição em ≥ `breakpoint.lg` | `Grid` de 12 colunas (DS03-04): a lista ordenada de etapas ocupa um bloco de colunas e a área da cena ocupa outro bloco de colunas, lado a lado, sem sobreposição. A distribuição exata de colunas é detalhe de composição da Etapa 07, dentro da grade aprovada |
```

**Depois (0.7):**

```text
| Composição em ≥ `breakpoint.lg` | `Grid` de 12 colunas (DS03-04): a lista ordenada de etapas ocupa um bloco de colunas (coluna da lista) e a coluna da cena ocupa outro bloco, lado a lado, sem sobreposição. Na coluna da cena, de cima para baixo: a linha do controle "Parar animação" (seção 9.2) e a área da cena. O link opcional para `#contato` fica numa linha própria **abaixo das duas colunas**, alinhado ao início da coluna da lista (A-4). A distribuição exata de colunas é detalhe de composição da Etapa 07, dentro da grade aprovada |
```

## 4. Seção: 4. Cena única: "Volume do método" (`features/method`)

**Antes (0.6):**

```text
| Posição | Alinhada ao início da lista, no fluxo normal da seção. Não é fixa nem "grudada" na tela (sem pinning e sem comportamento sticky) |
```

**Depois (0.7):**

```text
| Posição | A linha do controle começa alinhada ao início da lista; a área da cena vem logo abaixo dela, no fluxo normal da seção. Nada é fixo nem "grudado" na tela (sem pinning e sem comportamento sticky) |
```

## 5. Seção: 4. Cena única: "Volume do método" (`features/method`)

**Antes (0.6):**

```text
| Transformação entre estados | Interpolada: elementos mudam de escala, posição ou visibilidade. O que comanda a transformação (posição da rolagem ou gatilho único com duração limitada) depende da decisão 3D06-08 (seção 9.1). As seções 9 e 10 descrevem a versão que acompanha a rolagem, escolhida no briefing (3D06-B, b) |
```

**Depois (0.7):**

```text
| Transformação entre estados | Interpolada e proporcional ao progresso da rolagem (seção 9; 3D06-08, opção A). Elementos mudam de escala, posição ou opacidade **sempre de forma gradual**; nenhum elemento aparece ou desaparece de uma vez. Assim, nem a rolagem rápida para cima e para baixo produz alternância brusca de áreas claras e escuras (WCAG 2.3.1, nível A; A-8) |
```

## 6. Seção: 9. Orquestração com a rolagem (R-5)

**Antes (0.6):**

```text
| Início e fim | Progresso 0 quando o topo da área da cena entra pela base da tela; 1 quando a base da área chega ao terço superior da tela. Assim, toda a evolução acontece com a área visível |
```

**Depois (0.7):**

```text
| Início e fim | Progresso 0 quando o topo da área da cena entra pela base da tela; 1 quando a base da área chega ao terço superior da tela. Assim, toda a evolução acontece com a área visível. Como a linha do controle fica acima da área (seção 9.2.3), o controle entra na tela antes de o movimento começar (A-3) |
```

## 7. Seção: 9.2.1 O que é

**Antes (0.6):**

```text
| Quando existe | **Só enquanto houver cena viva** (seção 10). Em telas abaixo de lg, toque, reduced motion, sem WebGL, economia de dados, falha, perda de contexto ou sem JavaScript, há só o pôster, sem movimento a parar; o controle não é exibido, para não haver controle sem efeito |
```

**Depois (0.7):**

```text
| Quando existe | **Enquanto a cena for elegível** (seção 1, convenções), esteja ela em movimento ou parada pela pessoa. Com a cena parada, o controle continua exibido como "Retomar animação". Sem cena elegível (abaixo de lg, toque, reduced motion, sem WebGL, economia de dados, falha, perda de contexto, sem JavaScript, ou perda de elegibilidade durante a visualização), há só o pôster, e o controle não é exibido, para não haver controle sem efeito (A-1) |
```

## 8. Seção: 9.2.3 Posição

**Antes (0.6):**

```text
| Lugar | Na coluna da cena, logo abaixo da área da cena e alinhado ao início dela. Nunca sobre a cena nem sobre o pôster (IN-03; UX04-12) |
| Espaço reservado | Em ≥ `breakpoint.lg`, a linha do controle tem altura reservada igual à altura mínima de controle (`space.12`, DS03-02) mesmo quando o controle não é exibido. Assim, a troca pôster ↔ cena com o controle nunca desloca o layout (CLS 0, seção 11.2) |
| Visibilidade | Sempre visível enquanto existir cena viva, sem depender de hover ou foco |
| Disponível antes do movimento | A troca pôster → cena e a exibição do controle acontecem juntas e só com a área fora da tela (seção 9). Quando a área entra na tela, o controle já está lá |
| Superfície e foco | Sobre `color.surface.subtle`. Anel de foco `color.focus.ring` (6,12:1 a 7,23:1 sobre `canvas`, `subtle` e `raised`, `design-system.md` §7.2) com `focus.ring.width` e `focus.ring.offset`. Estados de hover, foco e ativo do Design System; nenhum estilo próprio |
```

**Depois (0.7):**

```text
| Lugar | **No topo da coluna da cena, acima da área da cena**, alinhado ao início dela (A-3, opção b). Nunca sobre a cena nem sobre o pôster (IN-03; UX04-12) |
| Espaço reservado | Em ≥ `breakpoint.lg`, a linha do controle tem **altura mínima** reservada igual à altura mínima de controle (`space.12`, DS03-02), mesmo quando o controle não é exibido; **a linha cresce com o conteúdo** (texto ampliado, espaçamento de texto alterado), sem cortar o rótulo (WCAG 1.4.4 e 1.4.12; A-6). Assim, a troca pôster ↔ cena com o controle nunca desloca o layout (CLS 0, seção 11.2) |
| Visibilidade | Sempre visível enquanto a cena for elegível, sem depender de hover ou foco |
| Disponível antes do movimento | A troca pôster → cena e a exibição do controle acontecem juntas e só com a área fora da tela (seção 9). Como a linha do controle fica acima da área, o controle entra na tela antes do topo da área, isto é, antes de o movimento começar. É também alcançável por Tab antes do movimento (A-3) |
| Superfície e foco | Sobre `color.surface.subtle`. Texto do `Button quiet` em `color.text.primary` (`design-system.md` §5.2): **13,50:1** sobre `color.surface.subtle`, calculado pela fórmula da WCAG 2.2 com os valores aprovados (`#22221F` sobre `#EEECE6`), igual nos estados normal, hover e ativo, que só acrescentam sublinhado (`design-system.md` §5.2 e §6). Nenhum estado `disabled` é usado (A-5). Anel de foco `color.focus.ring` (6,12:1 sobre `subtle`, `design-system.md` §10) com `focus.ring.width` e `focus.ring.offset`. Estados de hover, foco e ativo do Design System; nenhum estilo próprio |
```

## 9. Seção: 9.2.4 Comportamento

**Antes (0.6):**

```text
| Duração da escolha | Vale enquanto a página principal estiver aberta, inclusive ao rolar para longe e voltar ao Method. Não é guardada entre visitas nem em armazenamento do navegador (nenhum dado novo do visitante) |
| Reduced motion ativado durante a sessão | A cena vira pôster (seção 10) e o controle deixa de ser exibido. Se o controle estava com foco, o foco vai para o heading H2 do Method, como nas âncoras (UX §7.4) |
| Falha ou perda de contexto com a cena viva | Mesmo comportamento: pôster, controle removido e, se tinha foco, foco no H2 do Method |
```

**Depois (0.7):**

```text
| Duração da escolha | Vale para a **aba** enquanto o site estiver aberto nela: ao rolar para longe e voltar ao Method e ao ir a uma página de projeto e voltar, pelo link ou pelo histórico. Perde-se ao recarregar ou fechar a aba; outra aba começa com a cena em movimento. **Nada persiste além da aba:** a escolha não é gravada em cookie, em armazenamento permanente do navegador nem no servidor, e não é dado do visitante (A-10). A forma de manter o estado durante a navegação interna é da Etapa 07, dentro desses limites |
| Perda de elegibilidade durante a visualização | Regra única (A-2): largura abaixo de `breakpoint.lg` (inclusive por zoom do navegador), perda do ponteiro fino, reduced motion ativado, falha ou perda de contexto. Em todos os casos: a cena vira pôster (seção 10), o controle deixa de ser exibido e, se o controle estava com foco, o foco vai para o H2 do Method. Em ≥ lg, a linha reservada mantém a altura mínima. **A cena não volta na mesma visualização da página**, mesmo que a condição se reverta (largura de volta a ≥ lg, ponteiro fino de volta, reduced motion desativado); ela pode voltar no próximo carregamento, pelas regras normais (3D06-03) (A-2, A-9) |
| Foco no H2 | O H2 do Method é alvo de foco programático, fora da ordem de Tab, e fica inteiramente abaixo do cabeçalho persistente, como os headings de destino das âncoras e do menu (UX §7.2 e §8.1). Mover o foco para o H2 rola a página até ele, tirando a pessoa do ponto em que estava; esse salto é aceito como efeito de um evento raro (A-7) |
```

## 10. Seção: 9.2.5 Teclado e ordem de foco

**Antes (0.6):**

```text
| Ordem no documento | No Method: H2 → lista de etapas → área da cena → controle → link opcional para `#contato`. A ordem do documento segue a leitura visual em ≥ lg: lista à esquerda, cena e controle à direita, depois o link |
| Mudança na ordem de foco da página principal (UX §7.5) | Entre o item 5 (links de cada projeto) e o item 6 (link do Method para contato), entra o controle "Parar animação", **só quando há cena viva**. Sem cena viva, a ordem de foco da UX §7.5 fica como aprovada |
```

**Depois (0.7):**

```text
| Ordem no documento | No Method: H2 → lista de etapas → controle → área da cena → link opcional para `#contato` (A-4). A ordem do documento segue a leitura visual em ≥ lg: coluna da lista à esquerda; coluna da cena à direita, com o controle no topo; linha do link abaixo das duas colunas |
| Mudança na ordem de foco da página principal (UX §7.5) | Entre o item 5 (links de cada projeto) e o item 6 (link do Method para contato), entra o controle "Parar animação" / "Retomar animação", **só enquanto a cena for elegível** (UXA-01). Sem cena elegível, a ordem de foco da UX §7.5 fica como aprovada |
```

## 11. Seção: 9.2.6 O que a proposta altera em documentos aprovados

**Antes (0.6):**

```text
- **UX (`ux-architecture.md` §7.5):** mais um passo na ordem de foco, condicionado à cena viva (acréscimo UXA-01). Nenhuma mudança de seções, conteúdo, ordem ou superfícies.
```

**Depois (0.7):**

```text
- **UX (`ux-architecture.md` §7.5):** mais um passo na ordem de foco, condicionado à cena elegível (acréscimo UXA-01). Nenhuma mudança de seções, conteúdo, ordem ou superfícies.
```

## 12. Seção: 9.2.6 O que a proposta altera em documentos aprovados

**Antes (0.6):**

```text
- **Conteúdo:** dois textos de interface ("Parar animação" e "Retomar animação"), a aprovar como rascunho. Entram no modelo de conteúdo dos textos de Método na implementação (`ux-architecture.md` §9.4).
```

**Depois (0.7):**

```text
- **Conteúdo:** dois textos de interface, "Parar animação" e "Retomar animação", aprovados com a 3D06-08. Entram no modelo de conteúdo dos textos de Método na implementação (`ux-architecture.md` §9.4).
```

## 13. Seção: 10. Política de exibição e fallback (3D06-01)

**Antes (0.6):**

```text
| Preferência de reduced motion ativada durante a sessão | A cena é substituída pelo pôster imediatamente, sem transição (`motion-architecture.md`, O-2); o controle da seção 9.2 deixa de ser exibido |
| Cena parada pela pessoa ("Parar animação", seção 9.2) | Pôster na área da cena, até a pessoa retomar ou sair da página |
```

**Depois (0.7):**

```text
| Perda de elegibilidade durante a visualização (largura abaixo de lg, inclusive por zoom; perda do ponteiro fino; reduced motion ativado; falha; perda de contexto) | Pôster imediatamente, sem transição (`motion-architecture.md`, O-2); controle removido; foco no H2 se o controle tinha foco (seção 9.2.4). A cena não volta na mesma visualização da página, mesmo que a condição se reverta (A-2, A-9) |
| Cena parada pela pessoa ("Parar animação", seção 9.2) | Pôster na área da cena; a cena continua elegível e o controle continua exibido como "Retomar animação", até a pessoa retomar, recarregar ou fechar a aba (A-1, A-10) |
```

## 14. Seção: 10. Política de exibição e fallback (3D06-01)

**Antes (0.6):**

```text
O controle "Parar animação" (seção 9.2) só existe na primeira linha desta tabela, a da cena viva.
```

**Depois (0.7):**

```text
O controle "Parar animação" (seção 9.2) existe enquanto a cena for elegível: em movimento (primeira linha desta tabela) ou parada pela pessoa (última linha). Em nenhum outro caso.
```

## 15. Seção: 11.2 Orçamento

**Antes (0.6):**

```text
| Renderização | Sob demanda: só quando o estado da cena muda (progresso da rolagem nas opções A e D de 3D06-08; animação única de até cinco segundos na opção B). Zero quadros com a área fora da tela, com a aba oculta ou com o menu aberto | Sem custo contínuo de GPU nem de bateria; coerente com o princípio 5 |
```

**Depois (0.7):**

```text
| Renderização | Sob demanda: só quando o progresso da rolagem muda e a cena está em movimento. Zero quadros com a cena parada pela pessoa, com a área fora da tela, com a aba oculta ou com o menu aberto | Sem custo contínuo de GPU nem de bateria; coerente com o princípio 5 |
```

## 16. Seção: 12. Falhas e degradação

**Antes (0.6):**

```text
| Qualquer falha com a cena viva já exibida | Além do pôster, o controle "Parar animação" deixa de ser exibido; se tinha foco, o foco vai para o H2 do Method (seção 9.2.4). A linha reservada ao controle mantém a altura (sem deslocamento) |
```

**Depois (0.7):**

```text
| Qualquer falha com a cena elegível já exibida | Regra de perda de elegibilidade (seção 9.2.4): pôster, controle removido, foco no H2 se o controle tinha foco, linha reservada com altura mínima mantida, sem retorno na mesma visualização |
```

## 17. Seção: 14. Dependências para outras etapas

**Antes (0.6):**

```text
| 09 — QA | Testar cena viva, pôster abaixo de lg, toque, reduced motion (inclusive ativado durante a sessão), sem JavaScript, sem WebGL, perda de contexto, ausência de foco e de captura de ponteiro na cena, rolagem nos dois sentidos. **WCAG 2.2.2 (nível A) e teclado: seção 14.1** |
```

**Depois (0.7):**

```text
| 09 — QA | Testar cena viva, pôster abaixo de lg, toque, reduced motion (ativado e desativado durante a sessão), sem JavaScript, sem WebGL, perda de contexto, ausência de foco e de captura de ponteiro na cena, rolagem nos dois sentidos. **WCAG 2.2.2, 2.3.1, teclado e zoom: seção 14.1** |
```

## 18. Seção: 14.1 Critérios de QA — WCAG 2.2.2, 2.3.1, teclado e zoom (Etapa 09)

**Antes (0.6):**

```text
### 14.1 Critérios de QA — WCAG 2.2.2 e teclado (Etapa 09)
```

**Depois (0.7):**

```text
### 14.1 Critérios de QA — WCAG 2.2.2, 2.3.1, teclado e zoom (Etapa 09)
```

## 19. Seção: 14.1 Critérios de QA — WCAG 2.2.2, 2.3.1, teclado e zoom (Etapa 09)

**Antes (0.6):**

```text
Conforme a seção 9.2. Verificação manual, só com teclado e com leitor de tela: o Lighthouse e os verificadores automáticos não testam o SC 2.2.2.
```

**Depois (0.7):**

```text
Conforme as seções 4 e 9.2. Verificação manual, só com teclado e com leitor de tela: o Lighthouse e os verificadores automáticos não testam o SC 2.2.2 nem o 2.3.1.
```

## 20. Seção: 14.1 Critérios de QA — WCAG 2.2.2, 2.3.1, teclado e zoom (Etapa 09)

**Antes (0.6):**

```text
1. Sempre que a cena viva está na tela, o controle está visível e acionável antes de o movimento começar.
```

**Depois (0.7):**

```text
1. O controle está presente e alcançável por Tab antes de o movimento começar (A-3, a) e, com o controle no topo da coluna da cena, está visível quando o movimento começa (A-3, b). Verificar inclusive em 1366 × 768.
```

## 21. Seção: 14.1 Critérios de QA — WCAG 2.2.2, 2.3.1, teclado e zoom (Etapa 09)

**Antes (0.6):**

```text
6. O controle não aparece sem cena viva (telas pequenas, toque, reduced motion, sem WebGL, sem JavaScript, falha).
7. Na remoção do controle durante a sessão, o foco vai para o H2 do Method.
8. A ordem de foco é a da seção 9.2.5, com o controle entre os links de projeto e o link do Method.
```

**Depois (0.7):**

```text
6. O controle existe enquanto a cena for elegível, em movimento ("Parar animação") ou parada pela pessoa ("Retomar animação"), e não aparece sem cena elegível (telas pequenas, toque, reduced motion, sem WebGL, sem JavaScript, falha) (A-1).
7. Na perda de elegibilidade durante a visualização (zoom ou redimensionamento abaixo de lg, perda do ponteiro fino, reduced motion ativado, falha), a cena vira pôster, o controle some e, se tinha foco, o foco vai para o H2 do Method, sem ficar sob o cabeçalho. A cena não volta na mesma visualização, nem com a condição revertida ou o reduced motion desativado (A-2, A-7, A-9).
8. A ordem de foco é a da seção 9.2.5: H2 → lista → controle → cena (fora do foco) → link, com o controle entre os links de projeto e o link do Method; o link fica abaixo das duas colunas em ≥ lg (A-4).
```

## 22. Seção: 14.1 Critérios de QA — WCAG 2.2.2, 2.3.1, teclado e zoom (Etapa 09)

**Antes (0.6):**

```text
10. A escolha de parar vale até sair da página.
11. Nenhum movimento decorativo fica em paralelo à lista por mais de cinco segundos sem que o controle esteja disponível.
```

**Depois (0.7):**

```text
10. A escolha de parar vale na aba durante a navegação interna (principal → projeto → voltar, pelo link e pelo histórico) e se perde ao recarregar ou fechar a aba; nada é gravado em cookie nem em armazenamento permanente (A-10).
11. Nenhum movimento decorativo fica em paralelo à lista por mais de cinco segundos sem que o controle esteja presente e alcançável; com o controle no topo da coluna, ele está visível quando o movimento começa (A-3).
```

## 23. Seção: 14.1 Critérios de QA — WCAG 2.2.2, 2.3.1, teclado e zoom (Etapa 09)

**Antes (0.6):**

_(nada: trecho acrescentado)_

**Depois (0.7):**

```text
13. Contraste do rótulo do controle ≥ 4,5:1 sobre `color.surface.subtle` em todos os estados (esperado 13,50:1) e anel de foco ≥ 3:1 (A-5).
14. Com zoom de texto a 200% e com espaçamento de texto alterado, o rótulo do controle não é cortado e a linha cresce (A-6).
15. Uma rolagem rápida para cima e para baixo sobre a cena, gravada e analisada com ferramenta de detecção de flashes (por exemplo, PEAT ou Harding), não gera flash acima dos limites do WCAG 2.3.1 (A-8).
16. Leitores de tela (VoiceOver + Safari; NVDA + Chrome ou Firefox): o controle é lido como botão com o nome atual, sem estado "pressionado"; registrar se o novo nome é anunciado após a ativação; canvas e pôster não aparecem na navegação virtual.
```

## 24. Seção: 15. Propostas e decisões do usuário

**Antes (0.6):**

```text
| 3D06-08 | Conformidade da cena viva com o WCAG 2.2.2 (seção 9.1) | **Aprovada: opção A**, com o controle "Parar animação" da seção 9.2 (texto, posição, comportamento, teclado e passo adicional na ordem de foco da UX §7.5, só com cena viva) |
```

**Depois (0.7):**

```text
| 3D06-08 | Conformidade da cena viva com o WCAG 2.2.2 (seção 9.1) | **Aprovada: opção A**, com o controle "Parar animação" da seção 9.2. Ajustada em 2026-12-09 pelas correções da revisão independente: controle no topo da coluna da cena; existe enquanto a cena for elegível; perda de elegibilidade sem retorno na mesma visualização; escolha válida na aba, sem persistência além dela; link abaixo das duas colunas; ordem H2 → lista → controle → cena → link (seção 16.5) |
```

## 25. Seção: 16. Critérios de aceite (verificáveis por leitura)

**Antes (0.6):**

```text
- [ ] Achados A-1 a A-11 da revisão independente tratados conforme a decisão do usuário (seção 16.5).
```

**Depois (0.7):**

```text
- [x] Achados A-1 a A-11 da revisão independente tratados conforme a decisão do usuário (seção 16.5). *Correções aplicadas na versão 0.7; conferência pendente em sessão independente.*
```

## 26. Seção: 16. Critérios de aceite (verificáveis por leitura)

**Antes (0.6):**

_(nada: trecho acrescentado)_

**Depois (0.7):**

```text
- [ ] Correções da versão 0.7 conferidas em sessão independente.
```

## 27. Seção: Decisão do usuário e aplicação (2026-12-09)

**Antes (0.6):**

_(nada: trecho acrescentado)_

**Depois (0.7):**

```text
#### Decisão do usuário e aplicação (2026-12-09)

O usuário aprovou as correções de A-1 a A-11 como propostas, com estas escolhas: A-2 e A-9 sem retorno da cena na mesma visualização; A-3 com as opções (b) e (a); A-4 com o link numa linha própria abaixo das duas colunas e ordem H2 → lista → controle → cena → link; A-10 com a escolha válida na aba durante a navegação interna, perdida ao fechar ou recarregar, sem cookie nem armazenamento permanente. Correções aplicadas na versão 0.7, nas seções 1 (convenções), 4, 9, 9.2.1, 9.2.3, 9.2.4, 9.2.5, 9.2.6, 10, 11.2, 12, 14, 14.1 e 15. **Por decisão do usuário, a conferência dessas correções não foi feita nesta sessão**: fica para uma sessão de revisão independente.

```

## 28. Seção: 17. Pontos para o aprovador

**Antes (0.6):**

```text
Respondidos em 2026-12-09: 3D06-01 a 3D06-08. Pendentes:
```

**Depois (0.7):**

```text
Respondidos em 2026-12-09: 3D06-01 a 3D06-08 e as correções da seção 16.5. Pendentes:
```

## 29. Seção: 17. Pontos para o aprovador

**Antes (0.6):**

```text
1. Aprova as correções propostas para os achados da revisão independente (seção 16.5)? Em particular:
   - a regra de perda de elegibilidade sem retorno na mesma visualização (A-2 e A-9);
   - o controle no topo da coluna da cena (A-3, opção b);
   - a linha do link abaixo das duas colunas (A-4);
   - a escolha de parar válida na aba durante a navegação interna (A-10).
2. Depois das correções aplicadas e conferidas, aceita o gate "Performance validada" da Etapa 06?
```

**Depois (0.7):**

```text
1. Conferência das correções da versão 0.7 em sessão de revisão independente.
2. Depois da conferência, aceita o gate "Performance validada" da Etapa 06?

**Riscos que seriam aceitos com o gate (atualizados na versão 0.7):**

1. O teto de 220 KB do pacote 3D é estimativa; se for ultrapassado com as versões fixadas na Etapa 07, volta ao usuário.
2. O Lighthouse não carrega a cena, porque não rola até o Method; a Etapa 08 precisa medir com rolagem real.
3. A ausência de impacto no LCP inicial é expectativa, a verificar na Etapa 08.
4. WCAG 2.2.2, 2.3.1, teclado, zoom e leitores de tela só são verificáveis manualmente (seção 14.1, itens 1 a 16, Etapa 09).
5. Com menos de três etapas no método (C-11), o G-08 perde sentido e volta ao usuário.
6. As cores da cena seguem tokens de interface (3D06-02): se eles mudarem, a cena muda junto.
7. As correções da versão 0.7 ainda não foram conferidas; até a conferência independente, podem conter erro de redação ou incoerência entre seções.
8. As revisões são todas documentais, sem teste com usuários nem protótipo; a geometria do controle no topo da coluna (A-3) depende da composição final da Etapa 07.
9. A regra "sem retorno na mesma visualização" (A-2, A-9) privilegia a previsibilidade: quem reduz o zoom de volta para ≥ lg só verá a cena viva ao recarregar.
10. A escolha de parar vale para a aba (A-10): a Etapa 07 precisa manter esse estado durante a navegação interna sem cookie nem armazenamento permanente.
```

## 30. Seção: 18. Histórico do documento

**Antes (0.6):**

_(nada: trecho acrescentado)_

**Depois (0.7):**

```text
| 0.7 | 2026-12-09 | Correções A-1 a A-11 da revisão independente aprovadas pelo usuário e aplicadas: conceito de cena elegível; regra única de perda de elegibilidade sem retorno na mesma visualização; controle no topo da coluna da cena; link abaixo das duas colunas; ordem H2 → lista → controle → cena → link; escolha válida na aba sem persistência além dela; contraste do controle (13,50:1); altura mínima da linha; foco programático no H2; mudanças graduais (2.3.1); redação das seções 9.2.6 e 11.2; seção 14.1 ampliada (itens 1, 6 a 8, 10, 11 e 13 a 16). Conferência pendente em sessão independente. |
```


## Anexo: `APPROVED_DECISIONS.md`

Antes: as linhas 3D06-08.1 e UXA-01.1 não existiam. As linhas 3D06-08 e UXA-01 só receberam as anotações "ajustada por 3D06-08.1" e "ajustado por UXA-01.1".

**Depois:**

```text
| 3D06-08.1 | Ajuste da 3D06-08 pelas correções da revisão de acessibilidade independente (`3d-architecture.md` §16.5), aprovadas pelo usuário. **A-3:** o controle "Parar animação" fica no **topo da coluna da cena, acima da área da cena** (substitui "logo abaixo da cena"); critérios de QA exigem o controle presente e alcançável por Tab antes do movimento e visível quando o movimento começa. **A-1:** o controle existe enquanto a cena for elegível, em movimento ou parada pela pessoa. **A-2 e A-9:** regra única de perda de elegibilidade durante a visualização (largura abaixo de lg, inclusive por zoom; perda do ponteiro fino; reduced motion ativado; falha; perda de contexto): pôster, controle removido, foco no H2 se o controle tinha foco; **a cena não volta na mesma visualização da página**, mesmo que a condição se reverta. **A-10:** a escolha de parar vale para a aba durante a navegação interna (inclusive ir a uma página de projeto e voltar, pelo link ou pelo histórico) e se perde ao recarregar ou fechar a aba; **nada persiste além da aba**: nada vai para cookie, armazenamento permanente do navegador ou servidor (substitui "enquanto a página principal estiver aberta"). **A-4:** o link opcional para `#contato` fica numa linha própria abaixo das duas colunas. | Usuário, proprietário do projeto | 2026-12-09 | `3d-architecture.md` 0.7, seções 1, 4, 9.2, 10, 12 e 14.1; conferência pendente em sessão independente |
| UXA-01.1 | Ajuste da UXA-01: no Method, a ordem do documento e de foco passa a ser **H2 → lista → controle → área da cena (fora do foco) → link opcional para `#contato`**. Na ordem de foco da página principal (UX §7.5), o controle continua entre o item 5 (links de cada projeto) e o item 6 (link do Method), agora **enquanto a cena for elegível** (em movimento ou parada pela pessoa). Texto de `ux-architecture.md` 1.0 não reescrito. | Usuário, proprietário do projeto | 2026-12-09 | `ux-architecture.md` §7.5 (lido com UXA-01 e UXA-01.1); `3d-architecture.md` §9.2.5 |
```
