# Template — fluxo de prompts em quatro rodadas por etapa

Divide o trabalho de uma etapa em rodadas curtas, para reduzir a carga de contexto e impedir que o modelo invente resultados ou altere decisões antes de expor as lacunas. Use as rodadas em sequência na mesma sessão, uma por vez, revisando cada resultado antes de avançar.

Substitua os campos entre `{{ }}`. Exemplo preenchido: `docs/archive/opencode-etapa-01-implementacao.md`.

## Contexto fixo para todas as rodadas

- Etapa em curso: {{ETAPA}}. Estado e gate: ver `claude/context/CURRENT_STATUS.md`.
- Baseline que não pode ser substituído: {{STACK_E_ARQUITETURA}}.
- Distinguir sempre: **registrado**, **proposta**, **pendente** e **formalmente aprovado**.
- Não inventar dados, aprovações, nomes ou datas. Não executar comandos destrutivos, instalar ferramentas, publicar ou fazer commit.
- Idioma dos documentos: {{IDIOMA}}. Trabalhar em blocos pequenos e informar o resultado real dos comandos executados.

## Rodada 1 — Auditoria sem edição

```text
Atue como {{PAPEL}}. Nesta rodada, faça somente uma auditoria: NÃO edite, crie, apague ou instale nada.

Leia estas fontes e registre caminho e trecho que sustentam cada achado:
{{LISTA_DE_FONTES}}

Regra de evidência: execute as ferramentas de leitura disponíveis; não diga que verificou o que não viu. O que não puder verificar, marque como "não verificado".

Entregue em até {{LIMITE}} palavras:
1. O que realmente existe e o que está ausente.
2. Evidência por objetivo da etapa, separando requisito documentado de implementação existente.
3. Lacunas e conflitos entre documentos.
4. Arquivos que recomenda criar ou alterar e decisões que precisam da minha validação, com uma proposta por item.

Pare ao fim da auditoria e aguarde minha resposta.
```

**Revisão humana:** confirme, corrija ou rejeite cada proposta. O que não puder ser decidido fica pendente.

## Rodada 2 — Especificação e decisões

```text
Com base na auditoria e nas minhas respostas, atualize somente {{ENTREGAVEL}}.

Use minhas respostas como autorização apenas para as decisões que confirmei; marque as demais como pendentes. Não invente aprovação formal nem marque a etapa como concluída.

Ao terminar, mostre um resumo das decisões incorporadas e uma lista curta de pendências. Pare e aguarde minha validação.
```

**Revisão humana:** validar a especificação nesta conversa não é aprovar o gate da etapa.

## Rodada 3 — Consolidação

```text
Consolide a etapa usando as decisões que confirmei e {{ENTREGAVEL}}.

Antes de editar, releia a especificação, confirme o estado atual dos arquivos e apresente um plano curto. Altere somente: {{ARQUIVOS_PERMITIDOS}}. Não crie: {{ARQUIVOS_PROIBIDOS}}.

Mantenha a etapa como "revisão e aceite formal pendentes". Ao terminar, liste os arquivos criados ou alterados e as decisões ainda pendentes.
```

**Revisão humana:** conferir se alguma decisão não confirmada foi descrita como aprovada e se há conflito com ADRs.

## Rodada 4 — Verificação e fechamento

```text
Verifique a etapa. Leia a especificação e inspecione os arquivos alterados; não confie no seu resumo anterior.

Confira: nomes e links de arquivos, referências a seções existentes, alinhamento entre os documentos e ausência de aprovações não comprovadas. Corrija inconsistências e repita a revisão afetada.

Atualize `CURRENT_STATUS.md`, `CHANGE_HISTORY.md` e `NEXT_ACTIONS.md` apenas se o estado tiver mudado.

Responda com: arquivos alterados, verificações realmente feitas, limitações, decisões pendentes e status do gate. Pare sem iniciar a etapa seguinte.
```

## Resultado esperado

Entregável completo, decisões rastreáveis e documentação coerente. A etapa continua sem aceite formal até a aprovação humana explícita.
