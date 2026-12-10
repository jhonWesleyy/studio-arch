> **Arquivado em 2026-11-13.** As rodadas deste fluxo já foram executadas e o texto está defasado (cita "Next.js 15+" e arquivos de governança que foram consolidados). Não usar como instrução vigente. O formato reutilizável está em `docs/templates/prompt-rodadas-template.md`.

# Etapa 01 — fluxo de prompts para OpenCode + Qwen local

Este arquivo divide o trabalho em quatro rodadas curtas para reduzir carga de contexto e evitar que o Qwen invente resultados ou altere arquitetura antes de expor lacunas. Use os prompts em sequência na **mesma sessão do OpenCode**; não cole as quatro rodadas de uma vez. O `CLAUDE.md` reserva código para a Etapa 07 e o entregável de arquitetura permite adiar arquivos executáveis de configuração até essa etapa. Portanto, na Etapa 01, feche e documente o contrato técnico; não crie aplicação nem arquivos executáveis de configuração.

## Preparação

1. Abra este workspace no OpenCode:

   ```sh
   cd "/Users/j-wes_dev/projetos/Studio Arch"
   opencode
   ```

2. No TUI, use `/models` e confirme que selecionou o modelo local `qwen3.5:9b` (Ollama) ou seu equivalente local. Não escolha um provedor em nuvem.
3. Na máquina M5 com 16 GB, comece com contexto de 16k tokens. Aumente somente se houver memória disponível e o modelo estiver perdendo instruções por falta de contexto.
4. Cole a **Rodada 1** como primeira mensagem. Revise cada resultado antes de avançar. Na Rodada 2, responda às decisões pendentes; na Rodada 3, autorize a consolidação documental. Não peça criação de configuração executável ou aplicação nesta etapa.

O OpenCode aceita instruções persistentes em `AGENTS.md`; a Rodada 3 criará esse arquivo Markdown para sessões futuras. A documentação do OpenCode descreve [instruções de projeto](https://opencode.ai/docs/instructions/), [modelos locais](https://opencode.ai/docs/providers/) e a [TUI](https://opencode.ai/docs/cli/tui/).

## Contexto fixo para todas as rodadas

- A Etapa 01 — Arquitetura Base está **em revisão e não concluída**. A Etapa 02 — Design Tokens está **bloqueada** até o gate e seu aceite serem registrados.
- Stack registrada no baseline: Next.js 15+ / App Router, React 19, TypeScript estrito, Tailwind CSS v4, GSAP/ScrollTrigger, Three.js/R3F/Drei, ESLint, Prettier, Husky e lint-staged. Não substituir tecnologias aprovadas no baseline.
- Arquitetura alvo: Server First, feature-driven; Three.js isolado em `src/three/`; lógica GSAP isolada em `src/motion/`.
- Não inventar tokens visuais, identidade, portfólio, dados, animação ou aprovações. Distinguir sempre: **registrado**, **proposta**, **pendente** e **formalmente aprovado**.
- Não presumir que o workspace tenha Git, código, dependências, conexão de rede ou configurações executáveis. O estado auditado atualmente contém documentação, sem `package.json`, `tsconfig.json`, `src/` ou código de aplicação; confirme novamente antes de concluir. Não expor segredos. Não apagar alterações do usuário, executar comandos destrutivos, instalar ferramentas globalmente, publicar, fazer commit ou alterar fora do workspace.
- O projeto está em português brasileiro. Trabalhe em blocos pequenos, inspecione antes de editar e informe o resultado real dos comandos executados.

---

# Rodada 1 — Auditoria sem edição

```text
Atue como engenheiro sênior de frontend e arquiteto de software. Esta é a primeira rodada da Etapa 01 do Arch Studio. Nesta rodada, faça somente uma auditoria: NÃO edite, crie, apague ou instale arquivos.

Leia estas fontes, consultando apenas as seções relevantes e registrando caminho e cabeçalho/trecho que sustentam cada achado:
- `README.md`, `CLAUDE.md`
- `docs/PROJECT MASTER CONTEXT.md` (roadmap interno, stack, arquitetura, estrutura, TypeScript e qualidade)
- `docs/ARCHITECTURE DECISIONS RECORD (ADR).md`
- `docs/PROJECT ROADMAP.md` (Etapas 01 e 07, DoD e gates)
- `docs/AGENT OPERATING SYSTEM.md`
- `03-deliverables/stage-01-architecture/architecture-base.md`
- `claude/context/CURRENT_STATUS.md`
- `claude/governance/CONSTRAINTS.md`, `ACCEPTANCE_CRITERIA.md`, `APPROVED_DECISIONS.md`
- `claude/handoff/NEXT_ACTIONS.md`

Inspecione a árvore e procure configurações/código com ferramentas reais de leitura e busca. Verifique Node e gerenciadores de pacote usando comandos disponíveis, se o terminal estiver acessível; essa verificação serve para documentar o ambiente, não para instalar ou escolher automaticamente dependências. Para Git, use `git -C "/Users/j-wes_dev/projetos/Studio Arch" status --short --branch`; se falhar, informe o erro literal e conclua apenas que a pasta não é um repositório. Não use `git status /caminho` como prova de repositório. Nunca mostre `.env`, credenciais ou segredos.

**Regra de evidência:** execute ferramentas de leitura/terminal quando disponíveis. Não escreva comandos em blocos de código como substituto da execução; não diga que verificou se não viu o resultado. Para cada achado importante, indique caminho e evidência. Se o modo Planejamento bloquear terminal, use as ferramentas de leitura disponíveis e marque o que não foi possível verificar como “não verificado”, sem inventar resultado.

Entregue até 900 palavras, sem repetir documentos inteiros:
1. Arquivos realmente existentes/ausentes (incluindo README, CLAUDE, `package.json`, `tsconfig.json`, lockfiles e `src/`). Use os nomes corretos; `CLAUE.md` não é um arquivo do projeto.
2. Estado Git e ferramentas/versões, distinguindo disponível, indisponível e não verificado.
3. Evidência de stack, estrutura, convenções, configurações e gate; diferencie requisito documentado de implementação existente.
4. Lacunas e conflitos, em especial: o roadmap inclui “Configurações”, mas `CLAUDE.md` reserva código para a Etapa 07 e `architecture-base.md` permite adiar arquivos executáveis de configuração até lá. Recomende fechar o contrato documental na Etapa 01 e explicitar o adiamento da implementação para a Etapa 07, salvo decisão humana documentada em contrário.
5. Arquivos que recomenda criar/alterar e decisões técnicas que precisam da minha validação, com uma proposta por item.

Não edite nem instale nada nesta rodada. Não conclua a etapa nem comece Design Tokens. Pare ao fim da auditoria e aguarde minha resposta.
```

## Ponto de revisão humana

Leia a auditoria. Confirme, corrija ou rejeite as propostas que afetem stack, runtime, gerenciador de pacotes, instalação de dependências e arquivos de configuração. Se alguma proposta não puder ser decidida agora, instrua o modelo a deixá-la pendente e continuar sem inventar uma aprovação.

---

# Rodada 2 — Especificação e decisões

```text
Com base na auditoria desta sessão e na minha resposta às propostas, atualize somente a especificação documental da Etapa 01. NÃO crie código de aplicação, `AGENTS.md`, manifests, lockfiles, configs executáveis ou qualquer outro arquivo fora dos documentos de especificação nesta rodada.

Leia novamente os documentos de fonte necessários para confirmar o contexto. Atualize 03-deliverables/stage-01-architecture/architecture-base.md para definir:
- stack e versões/compatibilidade que foram confirmadas, separando fatos e propostas;
- estrutura alvo e limites entre app, features, componentes compartilhados, lib, motion e three;
- convenções de nomes, imports/exports, dependências, Server/Client Components, estilos, erros e ambiente;
- contrato esperado para Node, gerenciador/lockfile, scripts, TypeScript, ESLint, Prettier, Tailwind v4, hooks e CI;
- o que será implementado agora e o que pertence à Etapa 07;
- critérios de validação e pendências para o gate.

Use minhas respostas como autorização apenas para as decisões que confirmei. Marque as demais como pendentes. Não invente aprovação formal nem altere a Etapa 01 para concluída. Atualize apenas os documentos diretamente necessários para manter a especificação consistente; não preencha aprovações com nomes ou datas fictícios.

Ao terminar, mostre um resumo das decisões incorporadas e uma lista curta de pendências. Pare e aguarde minha validação da especificação antes de implementar.
```

## Ponto de revisão humana

Revise `architecture-base.md`. Dê autorização explícita para a Rodada 3 quando as decisões e justificativas de adiamento estiverem corretas. Aprovar a especificação nesta conversa **não** significa aprovar o gate final da Etapa 01.

---

# Rodada 3 — Consolidação documental e instruções OpenCode

```text
Consolide agora a Etapa 01 exclusivamente em documentação, usando decisões que confirmei e `03-deliverables/stage-01-architecture/architecture-base.md`. `CLAUDE.md` reserva código para a Etapa 07 e o entregável permite adiar configurações executáveis para essa etapa.

Antes de editar, releia a especificação, confirme o estado atual dos arquivos e apresente um plano curto. Não sobrescreva alterações existentes sem compreendê-las.

Crie/atualize somente arquivos Markdown necessários para concluir o contrato documental e continuidade: `03-deliverables/stage-01-architecture/architecture-base.md`, `AGENTS.md` (instruções persistentes do OpenCode), README e arquivos de governança/handoff diretamente afetados. Não edite indiscriminadamente todos os documentos; preserve histórico e corrija conflitos necessários.

Documente o adiamento de `package.json`, lockfile, `tsconfig`, ESLint/Prettier, Next/Tailwind runtime configs, scripts e arquivos-fonte para a Etapa 07, conforme `CLAUDE.md` e o entregável. O contrato TypeScript deve registrar as flags `strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes` e `noImplicitOverride`. Registre runtime/package manager e versões como decisões confirmadas ou propostas pendentes, sem instalar nem criar manifests. Justifique o adiamento de Husky/lint-staged caso Git ainda não exista.

Não crie `src/`, `app/`, `package.json`, lockfile, `.gitignore`, código, configs executáveis, páginas, componentes, stylesheet ou UI. Não instale dependências nem ferramentas.

Mantenha a Etapa 01 como “especificação consolidada; revisão/aceite formal pendente” e a Etapa 02 bloqueada. Ao terminar, liste arquivos Markdown criados/alterados e as decisões ainda pendentes. Não alegue validação de código.
```

## Ponto de revisão humana

Inspecione as mudanças documentais. Confirme que a especificação respeita o baseline e que o adiamento dos arquivos executáveis para a Etapa 07 está justificado. Se houver conflito com ADR, status contraditório ou decisão não confirmada descrita como aprovada, corrija antes da Rodada 4.

---

# Rodada 4 — Verificação documental e fechamento da sessão

```text
Faça a verificação documental da Etapa 01. Primeiro leia a especificação e inspecione os arquivos alterados; não confie apenas no seu resumo anterior. Confirme que nenhum manifest, lockfile, configuração executável ou código de aplicação foi criado.

Não rode build, lint, typecheck ou testes: não há aplicação/configuração executável nesta etapa. Verifique consistência dos nomes e links de arquivos, referências a seções existentes, alinhamento entre README/roadmap/ADR/contexto/governança e ausência de afirmações de aprovação não comprovadas. Se usar ferramentas de busca/leitura, mostre apenas resultados observados; não simule comandos.

Corrija inconsistências documentais e repita a revisão afetada. Confira:
- stack e quatro flags TypeScript mantidas no contrato;
- implementação de configs e aplicação explicitamente adiada para a Etapa 07;
- nenhuma decisão visual/tokens da Etapa 02 introduzidos;
- README, roadmap, contexto mestre, ADRs e continuidade consistentes;
- nenhum nome, data, aprovação ou evidência inventados.

Atualize CURRENT_STATUS.md, CHANGE_HISTORY.md, PROJECT_MEMORY.md e NEXT_ACTIONS.md apenas se o trabalho tiver alterado o estado. Mantenha Etapa 01 como “especificação consolidada; revisão/aceite formal pendente” até minha aprovação humana explícita. Mantenha Etapa 02 bloqueada.

Responda em português brasileiro com: arquivos Markdown alterados, verificações documentais realmente feitas, limitações, decisões pendentes e status do gate. Pare sem iniciar Etapa 02.
```

## Resultado esperado do fluxo

Ao fim das quatro rodadas, deve existir contrato arquitetural completo, decisões rastreáveis, instruções persistentes para OpenCode e documentação coerente. A implementação executável da toolchain e da aplicação fica para a Etapa 07, conforme as instruções do projeto. A Etapa 01 continua **sem aceite formal** até revisão humana explícita; a Etapa 02 não deve começar antes disso.
