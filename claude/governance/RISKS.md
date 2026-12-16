# Riscos atuais

**Atualizado em:** 2026-12-16

| Risco | Impacto | Mitigação |
|---|---|---|
| Versões conferidas em 2026-12-10 mudarem até a instalação | Fixar versão diferente da conferida | Reconferir no registro imediatamente antes de instalar (Fase 3 do 07.0); lockfile versionado e `packageManager` pinado (IM07-13). |
| TypeScript 7 é o `latest`, mas typescript-eslint exige `<6.1.0` e o type-check do Next depende da API de compilador | Quebra de lint ou de typecheck | Linha 6.0.x (IM07-14). |
| `exactOptionalPropertyTypes` com tipos de bibliotecas 3D e de motion | Atrito de tipagem na implementação | Adaptadores dentro de `three/` (IM07-06); exceção à flag continua exigindo ADR novo que substitua o ADR-003. |
| Plugins de lint (`eslint-config-next`, `eslint-plugin-boundaries`) sem suporte ao ESLint 10 | Regras de fronteira ou do Next indisponíveis | Conferir antes de instalar; versão compatível ou `no-restricted-imports`, com aviso ao usuário (IM07-10, IM07-19). |
| pnpm 12 bloqueia scripts de build de dependências | Dependências nativas quebradas | Liberar só o necessário, com aprovação (IM07-17). |
| Conteúdo provisório ou URL provisória chegarem à produção | Publicação com texto falso ou canônicas erradas | Marcador visível, `noindex`, `content:check` e checagem da URL antes do deploy (IM07-02, IM07-03, IM07-05). |
| Sem CI remoto até a Etapa 10 | Verificação depende da máquina local | Hooks locais e três execuções seguidas no gate (IM07-01, IM07-18). |
| 3D implementado antes do C-11 | Retrabalho se o método tiver menos de três etapas | Cena parametrizada, testada com 3 e 5; com menos de três, só pôster e volta ao usuário (IM07-04; condição 2 do G6). |
| Navegação no cliente não cumprida | Decisão 3D06-09 do G6 inviável | **Mitigado: comprovado em teste no 07.3** (`tests/navegacao-cliente.spec.ts`, critério da IM07-54 corrigida: marcador em `window`, nenhuma requisição de documento e `performance.timeOrigin` inalterado, com segundo marcador contra o bfcache e rolagem restaurada), na ida, na volta pelo histórico e na âncora de outra página; o controle negativo com recarga reprova o teste. O teste segue na suíte até o controle do 07.7 (condição 4 do G6). |
| Pacote 3D acima de 220 KB | Decisão do G6 inviável | Medição no 07.7; volta ao usuário (condição 1 do G6). |
| `app/` importa entradas públicas de `motion/` e `three/` (D17) | Uso indevido de internos dessas camadas a partir de `app/` | Regra de fronteira de imports no ESLint (Etapa 07); só `motion/providers/` e a entrada lazy de `three/` são permitidos. |
| Ponte de tokens lê custom properties em tempo de execução (D18) | Custo ou atraso antes da primeira animação ou do primeiro frame 3D; nomes fora de sincronia entre CSS e tipos | O uso pela camada de motion foi especificado na Etapa 05; estratégia e orçamento de 3D na Etapa 06; custo medido na Etapa 08. A verificação automática de sincronia fica na Etapa 07. |
| Revisão técnica feita pelo mesmo assistente que redigiu o entregável | Falta de segundo revisor independente | O aceite do gate cabe ao usuário, que pode pedir revisão adicional. |
| Contexto e ADRs divergirem após novas decisões | Fontes concorrentes e perda de rastreabilidade | Atualizar ADR, contexto mestre e governança juntos, com histórico. |

Os riscos aceitos nos gates G4, G5 e G6 estão registrados nos respectivos entregáveis: `docs/deliverables/stage-04-ux-architecture/ux-architecture.md`, seção 18; `docs/deliverables/stage-05-motion-architecture/motion-architecture.md`, seção 17; `docs/deliverables/stage-06-3d-architecture/3d-architecture.md`, seção 17 (riscos 1 a 11, aceitos com as quatro condições do G6). Riscos da Etapa 07: `docs/deliverables/stage-07-implementation/implementation-plan.md`, seção 12 (inclui, desde o 07.0, o ESLint 9.39.5 fora de suporte, o hook dependente do nvm no PATH e a telemetria do Next.js; desde o 07.2, os avisos de segurança do Next desligados e os limites dos testes em jsdom).

## Riscos encerrados

Encerrados pelos gates G1–G3, conforme os registros em `APPROVED_DECISIONS.md`.

| Risco | Como foi encerrado |
|---|---|
| Status histórico diz “concluída/aprovada” sem registro do gate | Revisão técnica e aceite registrados nas seções 9 e 10 do entregável; ADRs 001–015 validados. |
| Validação de especificação confundida com aceite do gate | Aceite explícito do usuário registrado em separado das decisões de especificação (G1). |
| Convenções e configurações incompletas | Contrato documental e critérios da Etapa 01 foram concluídos e aceitos no G1; a criação de configurações executáveis continua prevista para a Etapa 07. |
| Design System definido antes dos tokens e da UX | Tokens e Design System passaram pelos gates G2 e G3; ajustes necessários foram registrados e aprovados antes da Etapa 04. |
