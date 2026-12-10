# Etapa 05 — prompt de execução (Motion Architecture)

**Criado em:** 2026-12-04  
**Estado:** executado em 2026-12-04; arquivado em `docs/archive/` em 2026-12-04  
**Uso:** colar somente o bloco abaixo (sem estas notas) como uma única mensagem em uma sessão nova do Claude Code, aberta na raiz do workspace. O prompt tem quatro fases com paradas obrigatórias. Depois de executado, mover este arquivo para `docs/archive/`.

> Executado em 2026-12-04: briefing (MO05-B), proposta v0.1, decisões MO05-01 a MO05-07, revisões dos agentes 06 e 07 e gate da Etapa 05 aceito pelo usuário (registro G5 em `claude/governance/APPROVED_DECISIONS.md`; entregável `docs/deliverables/stage-05-motion-architecture/motion-architecture.md` versão 1.0). Mantido apenas como referência; não seguir como instrução vigente.

```text
Objetivo: executar a Etapa 05 — Motion Architecture do Arch Studio, liberada pelo aceite G4 de 2026-11-30. O gate desta etapa é "Experiência aprovada".

Atue como Motion Experience Agent (docs/agents/03-motion-experience-agent.md), coordenado pelo Project Orchestrator (docs/agents/00-project-orchestrator.md). O agente 03 define entradas, restrições herdadas, interfaces e critérios de conclusão desta etapa: siga-o. Trabalhe em quatro fases e PARE ao fim de cada uma, esperando minha resposta.

REGRAS DA SESSÃO
- Somente eu aprovo decisões e gates. Você propõe, pergunta e registra; nunca decide por mim. Só conta como aprovação uma resposta minha explícita nesta conversa.
- Somente especificação. Fora do escopo: código, CSS, nomes de funções, hooks, props ou APIs, e configuração (Etapa 07); cenas, câmeras, materiais e iluminação 3D (Etapa 06); medição real de performance (Etapa 08).
- Sem biblioteca nova. A stack de motion é GSAP + ScrollTrigger (ADR-006). Biblioteca de rolagem suave ou de transição de página só entra como proposta de ADR novo, nunca como decisão desta etapa.
- Durações, easings e distâncias somente dos motion tokens aprovados (design-tokens.md, seção 11). Valor novo só como proposta TC-NN, sem editar design-tokens.md.
- Não altere decisões aprovadas: ADRs 001–015, design-tokens.md 1.1, design-system.md 1.1, ux-architecture.md 1.0, decisões D, UX04 e AG. Se o motion exigir mudança, registre como proposta com ID, sem editar o documento aprovado. Mudança de narrativa é assunto do UX Strategy Agent (agente 01): registre como proposta, sem alterar a UX.
- Componentes compartilhados continuam sem GSAP e sem animação narrativa (D16). Nenhum texto sobre fotografia (UX04-12); se for proposto, o TC-03 volta como nova proposta TC (UX04-13). Ordem das seções, conteúdo e superfícies não mudam (UX04-01, UX04-11).
- Conteúdo nunca fica oculto à espera de uma animação: a página é completa sem JavaScript, sem GSAP e sob reduced motion. Nada atrasa o H1 nem a imagem principal. Sem rolagem sequestrada.
- Não crie pastas na raiz, não crie arquivos que não sejam Markdown, não apague nada. Documentos em português brasileiro. Não afirme que verificou o que não leu.

Entregável: docs/deliverables/stage-05-motion-architecture/motion-architecture.md

FASE 1 — Leitura e briefing (somente leitura)
Leia as entradas listadas no agente 03, além de: claude/handoff/NEXT_ACTIONS.md; docs/PROJECT ROADMAP.md, Etapa 05; ADR-006; docs/deliverables/stage-04-ux-architecture/ux-architecture.md, seção 7.1.
Responda em até 500 palavras:
1. Resumo do que já está decidido e limita o motion: os ganchos da seção 14 da UX com intenção e risco, os motion tokens disponíveis, as fronteiras D4, D15, D16 e D17, as ressalvas R-4 e R-5.
2. O que esta etapa precisa decidir, ligado aos objetivos do roadmap (Scroll Narratives, Timelines, Triggers, Progressive Reveals).
3. Conflitos ou tensões entre documentos, se houver (por exemplo: "Pinned Sections" na seção 22 do contexto mestre × "sem rolagem sequestrada" na UX e pinning removido sob reduced motion nos tokens).
4. Perguntas de briefing para mim, numeradas e com uma recomendação sua em cada, cobrindo no mínimo:
   a) intensidade geral: quão perceptível deve ser o motion, considerando "Subtle First" (contexto mestre, seção 21);
   b) cabeçalho na rolagem: sempre visível, recolhe ao descer e volta ao subir, ou outra opção (UX04-05; nunca cobrir âncora nem foco, WCAG 2.4.11);
   c) transição Projects → página de projeto: adotar, simplificar ou descartar, e o comportamento ao voltar;
   d) seções fixadas durante a rolagem (pinning): permitidas, limitadas ou proibidas;
   e) Hero — chegada: aceitar alguma entrada animada que não atrase o H1 nem a imagem principal, ou manter a primeira tela estática;
   f) Method: manter a opção de 3D para a Etapa 06 ou descartá-la já;
   g) telas pequenas e toque: mesmo motion, motion reduzido ou nenhum motion narrativo.
PARE.

FASE 2 — Proposta v0.1
Com minhas respostas, crie o entregável na versão 0.1 com estas seções:
1. Status, versão, escopo e fontes.
2. Princípios e limites: o que vale para todo o motion, com referência às fontes (contexto mestre, seções 21 e 22; tokens, seção 11; UX, seção 14; D16).
3. Inventário de ganchos: tabela com cada gancho da seção 14 da UX e a decisão proposta (adotar, ajustar ou descartar), com motivo.
4. Especificação por gancho adotado: intenção; gatilho descrito como comportamento (entrada na tela, progresso da rolagem, navegação); sequência com ordem dos elementos e tokens de duração, easing e distância; estado inicial e final; comportamento sem JavaScript ou GSAP; comportamento sob reduced motion; telas pequenas; teclado e foco; risco e mitigação.
5. Cabeçalho na rolagem: comportamento compatível com a D16 (transição CSS de estado ou orquestração fora do componente compartilhado) e com a WCAG 2.4.11.
6. Transição Projects → página de projeto: ida, volta, orientação do usuário e alternativa sem motion.
7. Feedback de estado em nível de feature, incluindo Studio e Contact (sem motion narrativo), sem alterar os estados dos componentes compartilhados.
8. Organização do motion por camada: o que é primitiva compartilhada em motion/, o que é timeline de feature em features/*/motion/ e o papel dos providers e de motion/reduced-motion/, conforme architecture-base.md, seções 4.2 e 5.4. Somente responsabilidades, sem código nem APIs.
9. Carregamento sob demanda do GSAP (R-4): quando o GSAP é carregado, o que fica fora da primeira tela, o que acontece sob reduced motion e o impacto esperado na primeira tela. Estratégia, sem código.
10. Regras de performance do motion: propriedades animáveis, nada de deslocamento de layout, nenhum elemento da primeira tela oculto até a animação, limites para animações simultâneas. Medição real na Etapa 08.
11. Posição sobre R-5 para a Etapa 06: como uma cena 3D controlada por scroll seria orquestrada pela feature, dado que motion/ e three/ não se importam.
12. Propostas pendentes de validação: tabela com ID MO05-NN, proposta, recomendação e alternativa. Inclua qualquer token novo (TC-NN) e qualquer proposta de ADR.
13. Dependências para outras etapas: o que segue para as Etapas 06, 07, 08 e 09.
14. Critérios de aceite verificáveis por leitura, incluindo os critérios de conclusão do agente 03.
15. Pontos para o aprovador: perguntas objetivas, citando os IDs.
16. Histórico do documento.
17. Registro do aceite do gate: PENDENTE.
Ao terminar, mostre um resumo de até 400 palavras e a lista das propostas MO05-NN. Não altere nenhum outro arquivo nesta fase. PARE.

FASE 3 — Decisões, revisão e dossiê
Com minhas respostas aos IDs:
1. Aplique exatamente o que decidi e suba o documento para a versão 0.2. Proposta recusada sai do texto e fica registrada como recusada na seção 12.
2. Peça a revisão do custo de carregamento como Performance Agent (docs/agents/06-performance-agent.md), só sobre as seções 9 e 10, e registre-a no documento.
3. Faça uma revisão de coerência como Technical Review Agent (docs/agents/07-technical-review-agent.md) e registre-a no documento:
   - todo gancho da seção 14 da UX tem decisão registrada, com comportamento sem motion e sob reduced motion;
   - nenhum valor fora dos motion tokens, salvo proposta TC aprovada;
   - nenhum GSAP nem animação narrativa em componente compartilhado (D16);
   - nenhum conteúdo oculto à espera de animação; H1 e imagem principal não atrasados;
   - nenhuma rolagem sequestrada; pinning, se houver, dentro do que decidi;
   - cabeçalho nunca cobre âncora nem foco;
   - nenhum texto sobre fotografia; ordem, conteúdo e superfícies inalterados;
   - Studio e Contact sem motion narrativo;
   - todo gancho adotado tem comportamento definido em telas pequenas e por teclado;
   - fronteiras D4, D15 e D17 respeitadas; nenhuma biblioteca nova;
   - R-4 definida; posição sobre R-5 registrada;
   - nenhuma decisão de código, API ou 3D.
4. Registre as decisões em claude/governance/APPROVED_DECISIONS.md, numa tabela "Decisões da Etapa 05 validadas pelo usuário", dizendo que não são o aceite do gate. Se aprovei token novo ou ADR novo, registre como acréscimo, sem editar design-tokens.md nem criar o ADR ainda: isso fica para a Fase 4.
5. Atualize CURRENT_STATUS.md e NEXT_ACTIONS.md: Etapa 05 em elaboração, dossiê submetido, gate pendente. Nova entrada em CHANGE_HISTORY.md.
6. Apresente o dossiê do gate: objetivos do roadmap (Scroll Narratives, Timelines, Triggers, Progressive Reveals) e onde cada um está; resultado das duas revisões; riscos que eu aceito junto com o gate.
Termine exatamente com: "Você aprova a experiência e aceita o gate da Etapa 05? Responda: ACEITO, ACEITO COM RESSALVAS (diga quais) ou NÃO ACEITO (diga o motivo)." PARE.

FASE 4 — Registro do gate
Mostre um plano curto com os arquivos que vai alterar e registre exatamente o que respondi.
- NÃO ACEITO: registre resultado e motivo na seção 17 do entregável, atualize CURRENT_STATUS.md, NEXT_ACTIONS.md e CHANGE_HISTORY.md. A Etapa 06 continua bloqueada.
- ACEITO ou ACEITO COM RESSALVAS:
  1. Entregável: versão 1.0, status com a data do aceite, seção 17 preenchida com as minhas palavras.
  2. APPROVED_DECISIONS.md: registro G5 e atualização de "Estado do gate".
  3. Se aprovei token novo: acrescente ao design-tokens.md como acréscimo datado ao baseline G2, no mesmo formato da seção 16, sem alterar nada que já estava aprovado.
  4. Se aprovei ADR novo: crie o arquivo em docs/adr/ com o próximo número livre, no modelo de docs/adr/README.md, atualize o índice desse README e marque o ADR substituído, se houver, sem reescrever o conteúdo dele.
  5. CURRENT_STATUS.md: Etapa 05 concluída; Etapa 06 liberada e não iniciada; parte da R-4 que cabe à Etapa 05 encerrada (Partial Hydration e Streaming seguem para a Etapa 08); ressalvas que seguem para outras etapas.
  6. NEXT_ACTIONS.md: próxima ação é a Etapa 06 (3D Architecture), partindo da posição sobre R-5, dos ganchos da Etapa 06 na seção 14 da UX e da nota de interpretação do gate na Etapa 06 do roadmap (AG-02b).
  7. CHANGE_HISTORY.md: nova entrada no topo.
  8. Mova este prompt (docs/deliverables/stage-05-motion-architecture/prompt-etapa-05.md) para docs/archive/, com nota de que foi executado e a data.
Não altere README.md, docs/PROJECT ROADMAP.md nem docs/AGENT OPERATING SYSTEM.md: eles apontam para CURRENT_STATUS.md.

Verificação final: releia os arquivos alterados e confira que o estado é o mesmo em CURRENT_STATUS.md, APPROVED_DECISIONS.md, NEXT_ACTIONS.md e na seção 17 do entregável; que todo caminho citado existe; que nenhum documento aprovado foi alterado fora dos acréscimos autorizados; que docs/agents/ não foi alterado; que nenhum arquivo que não seja Markdown foi criado. Responda com arquivos alterados, verificações feitas e resultados, e o estado final do gate. Pare sem iniciar a Etapa 06.
```

## Notas da revisão (2026-12-04)

- Mesmo formato do prompt da Etapa 04 (`docs/archive/prompt-etapa-04.md`): quatro fases com paradas, IDs de proposta, decisões registradas antes do gate, acréscimos ao baseline em vez de edição do documento aprovado e gate com registro próprio (G5).
- Conferido contra o workspace: o agente 03 com as decisões AG-01 de 2026-12-04; a seção 14 e a 7.1 da UX; a seção 11 dos tokens; as seções 4.2, 5.4 e 9.3 (R-4 e R-5) da arquitetura base; as seções 18, 21 e 22 do contexto mestre; a Etapa 05 do roadmap.
- Tensão tratada: o contexto mestre (seção 22) lista "Pinned Sections", enquanto a UX proíbe rolagem sequestrada e os tokens removem o pinning sob reduced motion. O prompt pede que a Fase 1 aponte a tensão e que eu decida (pergunta d).
- O agente 03 cita Locomotive como referência. O prompt deixa explícito que referência não autoriza biblioteca nova.
- O roadmap não define critérios de aceite para a Etapa 05 além de "Experiência aprovada". O prompt usa os critérios de conclusão do agente 03 e pede que o entregável os torne verificáveis (seção 14).
- Revisão de 2026-12-04: incluídos o caminho de um ADR novo aprovado (Fase 4), a divisão da R-4 entre as Etapas 05 e 08, a checagem de telas pequenas e teclado (agente 07, AG-05), o encaminhamento de mudança de narrativa ao agente 01 e a pergunta do Hero condicionada a não atrasar o H1.
- Limite: o prompt não foi executado.
