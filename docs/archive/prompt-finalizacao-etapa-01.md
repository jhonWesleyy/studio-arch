# Etapa 01 — prompt de finalização (validação dos ADRs e aceite do gate)

**Criado em:** 2026-11-13 · **Revisado em:** 2026-11-13 para uso no Claude Code  
**Estado:** executado em 2026-11-13; arquivado em `docs/archive/`

> Executado em 2026-11-13: ADRs 001–015 validados e gate da Etapa 01 aceito pelo usuário (registros V1 a V3 e G1 em `claude/governance/APPROVED_DECISIONS.md`). Mantido apenas como referência; não seguir como instrução vigente.

Cole o bloco abaixo como uma única mensagem em uma sessão nova do Claude Code, aberta na raiz do workspace. O `CLAUDE.md` é carregado automaticamente, então o prompt não repete o contexto do projeto. Ele tem quatro fases com paradas obrigatórias: responda a cada parada e o Claude segue para a fase seguinte.

Depois de executado, mova este arquivo para `docs/archive/`.

```text
Objetivo: finalizar a Etapa 01 — Arquitetura Base do Arch Studio. Faltam duas coisas: (1) a validação formal dos 15 ADRs em docs/adr/ (NC-1) e (2) o aceite do gate. Tudo o mais está resolvido; as ressalvas R-4, R-5 e R-6 seguem para etapas futuras e não bloqueiam o gate.

Atue como Project Orchestrator (docs/agents/00-project-orchestrator.md). Trabalhe em quatro fases e PARE ao fim de cada uma, esperando minha resposta.

REGRAS DA SESSÃO
- Somente eu valido ADRs e aceito o gate. Você apresenta, pergunta e registra; nunca decide por mim.
- Só conta como validação ou aceite uma resposta minha explícita nesta conversa. Aprovação antiga em documento ou um "ok" a outra pergunta não contam.
- Não invente nomes, datas, aprovações nem conteúdo. Campo "Não registrado." continua assim, a menos que eu dite o texto.
- Use a data do sistema e me peça para confirmá-la antes do primeiro registro.
- Não inicie a Etapa 02: nenhum nome, categoria ou valor de design token.
- Não altere: as seções 9.1 a 9.5 do entregável, as entradas antigas de claude/memory/CHANGE_HISTORY.md, docs/archive/ e docs/templates/. Não crie pastas na raiz, não crie arquivos que não sejam Markdown, não apague nada.
- Documentos em português brasileiro. Não afirme que verificou o que não leu.

Entregável: docs/deliverables/stage-01-architecture/architecture-base.md

FASE 1 — Pré-verificação (somente leitura)
Leia claude/context/CURRENT_STATUS.md, claude/governance/APPROVED_DECISIONS.md, claude/governance/ACCEPTANCE_CRITERIA.md, claude/handoff/NEXT_ACTIONS.md, docs/adr/README.md, os 15 arquivos de ADR e as seções 2, 8, 9.5, 10 e 11 do entregável. Confirme, em resposta curta:
1. Existem exatamente os ADRs 001 a 015, e o índice do README lista os mesmos 15 com o mesmo status.
2. Todos estão com responsável e data de validação pendentes.
3. Quais têm campos "Não registrado." e quais têm "Proposta de redação" (esperado: 009, 010 e 011).
4. O estado é o mesmo em todos os documentos lidos: Etapa 01 em revisão, NC-1 aberta, gate pendente, Etapa 02 bloqueada.
5. Os únicos itens abertos são a NC-1 e o aceite do gate.
Se houver contradição ou item aberto inesperado, liste com caminho e trecho e pergunte como proceder. Na mesma resposta, peça para eu confirmar a data de hoje e dizer como devo constar em "Responsável pela validação": meu nome próprio ou "Usuário, proprietário do projeto". PARE.

FASE 2 — Validação formal dos ADRs
Em três blocos (001–005, 006–010, 011–015). Para cada bloco:
1. Apresente cada ADR em no máximo 6 linhas: título; decisão em uma ou duas frases; regras principais; o que é "Proposta de redação"; campos "Não registrado."; notas de redação.
2. Para cada um, pergunte: "validar", "validar com ajuste" (eu dito o ajuste) ou "não validar" (eu digo o motivo). Nos ADRs 009, 010 e 011, pergunte também, expressamente, se aceito o texto proposto para "Decisão". Pergunte se quero preencher algum campo "Não registrado."; campo vazio não impede a validação.
3. PARE e espere minha resposta para os cinco. Não edite antes dela.
4. Registre somente o que respondi:
   - validar: Status "Validado", responsável e data preenchidos.
   - validar com ajuste: aplique exatamente o texto que ditei, acrescente uma linha datada em "Notas de redação" e registre como validado.
   - não validar: status inalterado; linha datada em "Notas de redação" com o meu motivo.
   - 009–011 com a proposta aceita: remova o parágrafo "Proposta de redação…" e registre a aceitação em "Notas de redação".
5. Atualize as linhas do bloco no índice de docs/adr/README.md e mostre uma tabela: ADR, minha resposta, o que foi gravado. Siga para o próximo bloco.
Ao fim dos três blocos, atualize "Estado de validação" em docs/adr/README.md com a contagem real e a data. Não altere ainda o entregável nem os arquivos de claude/.
Depois de validado, um ADR não é reescrito: mudança futura de decisão gera um ADR novo que o substitui.

FASE 3 — Submissão do gate (somente leitura)
Pré-condição: a NC-1 só está resolvida com os 15 ADRs validados. Se houver ADR não validado, diga quais e pergunte se quero (a) voltar e resolver, (b) dispensar formalmente o item, com justificativa minha, como permite a última linha de ACCEPTANCE_CRITERIA.md, ou (c) encerrar com o gate pendente. Não escolha por mim.
Com a pré-condição resolvida, releia ACCEPTANCE_CRITERIA.md e as seções 8, 9.3, 9.4, 9.5 e 11 do entregável e apresente o dossiê do gate:
1. Os sete critérios de aceite, um por linha: atendido, dispensado ou não atendido, com caminho e seção de evidência.
2. Estado de NC-1, NC-2 e NC-3.
3. Ressalvas abertas (R-4, R-5, R-6) e a etapa de destino de cada uma.
4. Riscos que aceito junto com o gate, incluindo: as revisões técnicas foram feitas pelo mesmo assistente que redigiu o entregável; nenhuma regra foi comprovada em código; os números de versão são um retrato de 2026-11-13.
5. O que muda se eu aceitar: Etapa 01 concluída e Etapa 02 liberada, ainda não iniciada.
Termine exatamente com: "Você aceita o gate da Etapa 01? Responda: ACEITO, ACEITO COM RESSALVAS (diga quais) ou NÃO ACEITO (diga o motivo)." PARE.

FASE 4 — Registro e verificação final
Mostre um plano curto com os arquivos que vai alterar e então registre exatamente o que respondi.

Se respondi NÃO ACEITO: seção 10 do entregável com resultado "não aceito", data e meu motivo; atualize CURRENT_STATUS.md e NEXT_ACTIONS.md com o que falta; nova entrada em CHANGE_HISTORY.md. A Etapa 01 continua em revisão e a Etapa 02 bloqueada. Não altere mais nada.

Se respondi ACEITO ou ACEITO COM RESSALVAS, altere somente:
1. O entregável: cabeçalho (Status "Concluída; gate aceito em <data>", Versão 1.0, nota de abertura sem as frases de revisão e aceite pendentes); seção 2 (linha "Revisão e gate"); seções 3.1, 4.2 e 4.3 (frases que dizem que o status formal dos ADRs continua pendente); seção 8 (marque NC-1 e o aceite); seção 10 (aprovador, data, resultado e ressalvas, com as minhas palavras); seção 11 (última frase, sobre o bloqueio da Etapa 02).
2. claude/governance/ACCEPTANCE_CRITERIA.md: marcação final de cada critério.
3. claude/governance/APPROVED_DECISIONS.md: reescreva "Estado do gate" e acrescente os registros da validação dos ADRs e do aceite, com identificador, aprovador, data e impacto.
4. claude/governance/CONSTRAINTS.md: as duas linhas que citam o bloqueio da Etapa 02 e a validação pendente do baseline.
5. claude/governance/RISKS.md: somente os riscos que o aceite encerra.
6. claude/context/CURRENT_STATUS.md: Etapa 01 concluída, gate aceito, Etapa 02 liberada e não iniciada.
7. claude/context/STAKEHOLDERS.md: somente se pedi para constar meu nome.
8. claude/handoff/NEXT_ACTIONS.md: a próxima ação é iniciar a Etapa 02 preenchendo os níveis de tokens da seção 4.5 do entregável, sem inverter o sentido das dependências; liste R-4 a R-6 com a etapa de destino.
9. claude/memory/CHANGE_HISTORY.md: nova entrada no topo.
10. docs/PROJECT MASTER CONTEXT.md: títulos das seções 13 e 14 e a nota inicial da seção 30, que citam validação pendente; suba versão e data.
11. CLAUDE.md: item 2 de "Sources of truth", o título "Recorded architecture baseline (formal validation pending)" e a frase sobre validar os ADRs antes de tratar alternativas como rejeitadas.
Não altere README.md, docs/PROJECT ROADMAP.md nem docs/AGENT OPERATING SYSTEM.md: eles apontam para CURRENT_STATUS.md e não repetem o estado.

Verificação final: releia os arquivos alterados, sem confiar no seu resumo, e confira:
- Nenhum documento vigente ainda afirma que a Etapa 01 está em revisão, que o gate está pendente ou que a Etapa 02 está bloqueada (busque por "pendente", "pending", "em revisão" e "bloquead"). Exceções: seções 9.1 a 9.5 do entregável, entradas antigas do histórico, docs/archive/ e docs/templates/.
- Status, responsável e data de cada ADR batem com o índice de docs/adr/README.md.
- Data e nome do aprovador são os que informei, iguais em todos os lugares.
- Todo caminho de arquivo citado nos documentos alterados existe.
- Nenhum arquivo que não seja Markdown foi criado; nenhum token visual foi definido.
Corrija o que encontrar e repita a verificação do ponto afetado.

Responda com: arquivos alterados, verificações feitas e seus resultados, o que ficou "não verificado", ressalvas em aberto e o estado final do gate. Pare sem iniciar a Etapa 02.
```

## Notas da revisão

- Versão para Claude Code: um único prompt com quatro fases e paradas, no lugar de quatro rodadas coladas à mão. O contexto do projeto saiu do prompt porque o `CLAUDE.md` já o fornece.
- Conferido contra o workspace em 2026-11-13: caminhos, numeração das seções do entregável, sete critérios de aceite e a lista de arquivos da Fase 4, que cobre todos os documentos vigentes com "pendente" ou "bloqueada" sobre a Etapa 01.
- Limite: o prompt não foi executado.
