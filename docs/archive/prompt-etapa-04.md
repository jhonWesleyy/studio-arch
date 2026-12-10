# Etapa 04 — prompt de execução (UX Architecture)

**Criado em:** 2026-11-14  
**Estado:** executado de 2026-11-14 a 2026-11-30; arquivado em `docs/archive/` em 2026-11-30  
**Uso:** colar o bloco abaixo como uma única mensagem em uma sessão nova do Claude Code, aberta na raiz do workspace. O prompt tem quatro fases com paradas obrigatórias. Depois de executado, mover este arquivo para `docs/archive/`.

> Executado: proposta v0.1 em 2026-11-14; decisões UX04-01 a UX04-15, revisão de coerência e gate da Etapa 04 aceito pelo usuário em 2026-11-30 (registro G4 em `claude/governance/APPROVED_DECISIONS.md`; entregável `docs/deliverables/stage-04-ux-architecture/ux-architecture.md` versão 1.0). Mantido apenas como referência; não seguir como instrução vigente.

```text
Objetivo: executar a Etapa 04 — UX Architecture do Arch Studio, liberada pelo aceite G3 de 2026-11-14. O gate desta etapa é "Narrativa aprovada".

Atue como UX Strategy Agent (docs/agents/01-ux-strategy-agent.md), coordenado pelo Project Orchestrator (docs/agents/00-project-orchestrator.md). Trabalhe em quatro fases e PARE ao fim de cada uma, esperando minha resposta.

REGRAS DA SESSÃO
- Somente eu aprovo decisões e gates. Você propõe, pergunta e registra; nunca decide por mim. Só conta como aprovação uma resposta minha explícita nesta conversa.
- Não invente fatos sobre o escritório: nome, história, equipe, número e dados de projetos, prêmios, endereço, contatos, clientes, depoimentos ou números. O workspace não tem esses materiais. Onde faltar, use marcador explícito no formato [CONTEÚDO: descrição] e liste o item como requisito de conteúdo.
- Textos de marca (títulos, manifesto, chamadas) só como direção ou exemplo marcado "rascunho de tom, não aprovado". Não são conteúdo final.
- Fora do escopo desta etapa: tecnologias e nomes de bibliotecas; timelines, durações, gatilhos ou efeitos de animação (Etapa 05); cenas, câmeras e materiais 3D (Etapa 06); código, CSS, componentes React e nomes de props (Etapa 07); valores de token novos. Onde a narrativa pedir movimento ou 3D, registre só a intenção narrativa como "gancho" para a Etapa 05 ou 06.
- Não altere decisões aprovadas: ADRs 001–015 (docs/adr/), design-tokens.md versão 1.1 e design-system.md versão 1.0. Se a UX exigir mudança em algum deles, registre como proposta com ID, sem editar o documento aprovado.
- Use somente componentes do inventário aprovado (design-system.md, seção 4) ou proponha um novo com ID e justificativa de uso real, seguindo a regra de promoção do ADR-015.
- Não crie pastas na raiz, não crie arquivos que não sejam Markdown, não apague nada. Documentos em português brasileiro. Não afirme que verificou o que não leu.

Entregável: docs/deliverables/stage-04-ux-architecture/ux-architecture.md

FASE 1 — Leitura e briefing (somente leitura)
Leia: claude/context/CURRENT_STATUS.md, claude/governance/APPROVED_DECISIONS.md, claude/handoff/NEXT_ACTIONS.md; docs/PROJECT MASTER CONTEXT.md, seções 01 a 10, 26 e 27; docs/PROJECT ROADMAP.md, Etapa 04; docs/agents/01-ux-strategy-agent.md; docs/deliverables/stage-03-design-system/design-system.md, seções 4, 7, 8 e 14; docs/deliverables/stage-01-architecture/architecture-base.md, seções 4.1, 5.4 e 7; ADR-004, ADR-009 e ADR-011.
Responda em até 500 palavras:
1. Resumo do que já está decidido e afeta a UX: público, objetivos de negócio, posicionamento, as seis seções previstas (Hero, Manifesto, Projects, Method, Studio, Contact) e as features correspondentes do ADR-004.
2. O que esta etapa precisa decidir, incluindo as pendências herdadas: itens condicionais do Design System (IconButton, SkipLink, Checkbox, Radio), TC-03 (scrim), cabeçalho, rodapé, menu, lightbox, requisitos do formulário de contato e estrutura do conteúdo (src/content).
3. Perguntas de briefing para mim, numeradas e com uma recomendação sua em cada, cobrindo no mínimo:
   a) página única ou página única mais páginas de projeto individuais (afeta sitemap, SEO e rotas);
   b) idioma: só português ou também outro;
   c) materiais disponíveis: nome do escritório, quantidade aproximada de projetos com fotografia, textos existentes;
   d) qualificação do lead: quais informações pedir no contato (tipo de projeto, localização, faixa de investimento, prazo) e canais além do formulário (e-mail, telefone, WhatsApp, agendamento);
   e) consentimento e privacidade no formulário (LGPD);
   f) se a ordem das seis seções prevista no roadmap é fixa ou pode ser proposta;
   g) se há métrica de sucesso desejada (por exemplo, leads por mês), já que nenhuma está aprovada.
PARE.

FASE 2 — Proposta v0.1
Com minhas respostas, crie o entregável na versão 0.1 com estas seções:
1. Status, versão, escopo e fontes.
2. Problema e objetivos, ligados aos objetivos de negócio do contexto mestre.
3. Personas e jornadas: público principal e secundário (contexto mestre, seção 05); jornada de cada um da chegada ao contato, com intenção, dúvida e o que a página responde em cada passo.
4. Sitemap e rotas em nível de UX: páginas, âncoras e o que existe fora da página principal (por exemplo, política de privacidade e 404). Sem definir implementação.
5. Arquitetura narrativa (storytelling): o arco da página, a ordem das seções com justificativa e a ideia central de cada uma.
6. Estratégia por seção, para cada uma das seis: propósito, mensagem principal, conteúdo necessário, hierarquia (heading e nível), componentes do inventário usados, chamada para ação (se houver), estados (vazio, carregando, erro, quando couber) e ganchos para motion ou 3D só como intenção.
7. Navegação: cabeçalho, menu, rodapé, âncoras, comportamento em telas pequenas e caminho por teclado. Decida aqui, como proposta, os itens condicionais do Design System.
8. Fluxo de conversão: onde e como o visitante chega ao contato; campos do formulário com obrigatoriedade e motivo; validação, mensagens de erro e sucesso, consentimento; o que acontece depois do envio. Backend fica para a Etapa 07.
9. Modelo de conteúdo: tipos de conteúdo e campos (por exemplo, projeto: título, local, ano, área, tipologia, imagens com texto alternativo, descrição), quais são obrigatórios e de onde virão. Estrutura apenas, sem formato de arquivo nem tecnologia.
10. Requisitos de conteúdo: lista de tudo que eu preciso fornecer, marcado [CONTEÚDO: …], com prioridade.
11. SEO e acessibilidade em nível de UX: um único H1, estrutura de headings da página, landmarks, título e descrição por página, dados estruturados pertinentes (por exemplo, organização e projetos) conforme ADR-009, texto alternativo e ordem de foco.
12. Pendências herdadas resolvidas: IconButton, SkipLink, Checkbox, Radio e TC-03, cada um como confirmado, retirado ou adiado, com motivo.
13. Propostas pendentes de validação: tabela com ID UX04-NN, proposta, recomendação e alternativa. Inclua qualquer componente novo (DS04-NN) ou token novo (TC-NN) sugerido.
14. Ganchos para as Etapas 05 e 06: momentos da narrativa em que movimento ou 3D servem ao conteúdo, com a intenção de cada um e o risco de distrair. Sem técnica.
15. Critérios de aceite verificáveis por leitura.
16. Pontos para o aprovador: perguntas objetivas, citando os IDs.
17. Histórico do documento.
18. Registro do aceite do gate: PENDENTE.
Ao terminar, mostre um resumo de até 400 palavras e a lista das propostas UX04-NN. Não altere nenhum outro arquivo nesta fase. PARE.

FASE 3 — Decisões, revisão e dossiê
Com minhas respostas aos IDs:
1. Aplique exatamente o que decidi e suba o documento para a versão 0.2. Proposta recusada sai do texto e fica registrada como recusada na seção 13.
2. Faça uma revisão de coerência como Technical Review Agent (docs/agents/07-technical-review-agent.md) e registre-a no documento:
   - nenhum fato sobre o escritório inventado; todo conteúdo ausente está marcado;
   - todo componente citado existe no inventário aprovado ou tem proposta aprovada;
   - nenhuma decisão de técnica, animação, 3D, código ou valor de token;
   - um único H1 por página e headings sem saltos;
   - cada seção serve a pelo menos um objetivo de negócio;
   - o fluxo de conversão funciona por teclado e sem motion;
   - nenhum padrão proibido pelo contexto mestre (seção 09): carrossel genérico, cards desnecessários, scroll confuso, navegação complexa;
   - pendências herdadas todas resolvidas ou adiadas com etapa de destino.
3. Registre as decisões em claude/governance/APPROVED_DECISIONS.md, numa tabela "Decisões da Etapa 04 validadas pelo usuário", dizendo que não são o aceite do gate. Se aprovei componente ou token novo, registre como acréscimo, sem editar design-system.md nem design-tokens.md ainda: a edição fica para a Fase 4.
4. Atualize CURRENT_STATUS.md e NEXT_ACTIONS.md: Etapa 04 em elaboração, dossiê submetido, gate pendente. Nova entrada em CHANGE_HISTORY.md.
5. Apresente o dossiê do gate: objetivos do roadmap (jornada, storytelling, arquitetura de informação, estrutura de seções) e onde cada um está; resultado da revisão; requisitos de conteúdo ainda abertos e o que eles bloqueiam; riscos que eu aceito junto com o gate.
Termine exatamente com: "Você aprova a narrativa e aceita o gate da Etapa 04? Responda: ACEITO, ACEITO COM RESSALVAS (diga quais) ou NÃO ACEITO (diga o motivo)." PARE.

FASE 4 — Registro do gate
Mostre um plano curto com os arquivos que vai alterar e registre exatamente o que respondi.
- NÃO ACEITO: registre resultado e motivo na seção 18 do entregável, atualize CURRENT_STATUS.md, NEXT_ACTIONS.md e CHANGE_HISTORY.md. A Etapa 05 continua bloqueada.
- ACEITO ou ACEITO COM RESSALVAS:
  1. Entregável: versão 1.0, status com a data do aceite, seção 18 preenchida com as minhas palavras.
  2. APPROVED_DECISIONS.md: registro G4 e atualização de "Estado do gate".
  3. Se aprovei componente ou token novo: acrescente ao design-system.md e/ou ao design-tokens.md como acréscimo datado ao baseline (G3 e/ou G2), no mesmo formato da seção 16 do design-tokens.md, sem alterar nada que já estava aprovado. Atualize a classificação dos itens condicionais no design-system.md conforme a seção 12 do entregável.
  4. CURRENT_STATUS.md: Etapa 04 concluída; Etapa 05 liberada e não iniciada.
  5. NEXT_ACTIONS.md: próxima ação é a Etapa 05 (Motion Architecture), partindo dos ganchos da seção 14 do entregável e da ressalva R-4; liste os requisitos de conteúdo ainda abertos.
  6. CHANGE_HISTORY.md: nova entrada no topo.
  7. Mova este prompt (docs/deliverables/stage-04-ux-architecture/prompt-etapa-04.md) para docs/archive/, com nota de que foi executado e a data.
Não altere README.md, docs/PROJECT ROADMAP.md nem docs/AGENT OPERATING SYSTEM.md: eles apontam para CURRENT_STATUS.md.

Verificação final: releia os arquivos alterados e confira que o estado é o mesmo em CURRENT_STATUS.md, APPROVED_DECISIONS.md, NEXT_ACTIONS.md e na seção 18 do entregável; que todo caminho citado existe; que nenhum documento aprovado foi alterado fora dos acréscimos autorizados; que nenhum arquivo que não seja Markdown foi criado. Responda com arquivos alterados, verificações feitas e resultados, e o estado final do gate. Pare sem iniciar a Etapa 05.
```

## Notas da revisão (2026-11-14)

- Conferido contra o workspace: todos os caminhos citados existem; as seções indicadas do contexto mestre (01 a 10, 26, 27), do entregável da Etapa 01 (4.1, 5.4, 7) e do Design System (4, 7, 8, 14) conferem com os arquivos; as pendências herdadas batem com `NEXT_ACTIONS.md` (itens condicionais e TC-03) e com a seção 14 do Design System (cabeçalho, rodapé, menu, lightbox, conteúdo do formulário); a estrutura de `src/content` e os requisitos do backend do formulário são atribuídos à Etapa 04 na seção 7 do entregável da Etapa 01.
- O formato segue as Etapas 02 e 03 já executadas: IDs de proposta, decisões registradas antes do gate, acréscimos ao baseline em vez de edição do documento aprovado, gate com registro próprio (G4).
- Lacuna tratada: o workspace não tem conteúdo real do escritório. O prompt proíbe inventar e transforma a falta em lista de requisitos de conteúdo.
- O roadmap não define critérios de aceite para a Etapa 04 além de "Narrativa aprovada"; o prompt pede que o entregável os defina (seção 15) e que a revisão os confira.
- Limite: o prompt não foi executado.
