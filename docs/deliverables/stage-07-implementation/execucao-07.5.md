# Studio Arch · 07.5 · Formulário de demonstração

Base `e4ae8ad`, branch `codex/07.5-formulario`. Decisões IM07-09 e IM07-85 a IM07-91. [Estado vigente da etapa](../../../claude/context/CURRENT_STATUS.md).

## Opções aprovadas

| Campo | Opções |
|---|---|
| Tipo de projeto, obrigatório (C-07) | Casa urbana, Casa de serra, Casa de praia, Casa de campo e Outro projeto residencial |
| Prazo previsto para iniciar o projeto, opcional (C-13) | Em até 6 meses, Após 6 meses e em até 1 ano, Em mais de 1 ano e Ainda não defini |

## Tratamento na demonstração

- O formulário envia os dados por POST para uma Server Action da feature `contact`. O Zod valida os valores no servidor. A demonstração devolve o resultado na própria página. Em caso de erro, a resposta devolve os valores necessários para correção. Em caso de sucesso, a resposta contém apenas o estado de confirmação.
- O transporte de demonstração é usado em todos os ambientes. A aplicação não registra os campos em logs, grava submissões ou chama um serviço de entrega. A revisão da política e dos logs da hospedagem segue em C-09.
- O servidor combina campo isca, intervalo mínimo de dois segundos e 12 requisições por minuto por origem. A contagem inclui o preenchimento com exemplos. O horário de abertura é gerado por requisição e capturado pela Server Action. Com isso, a rota inicial é renderizada sob demanda. As fichas de projeto continuam pré-renderizadas.
- Na Vercel, o contador usa o endereço de origem informado pela plataforma, após validar seu formato. Fora da plataforma, ou na ausência desse endereço, usa um contador compartilhado por processo. A memória guarda contadores temporários e origens, sem valores dos campos. O limite vale por instância. Em ambiente serverless, instâncias diferentes mantêm contadores independentes e reinícios zeram a contagem. É uma proteção básica da demonstração, sem garantia de um limite global.

## Verificação de 21/12/2026

- `pnpm audit` consultou o registro npm e não reportou vulnerabilidades conhecidas nas dependências. O Next permanece na versão 16.5.2. [Avisos do Next.js](https://github.com/vercel/next.js/security/advisories).
- Build, lint, tipos, formatação, 339 testes Vitest e 84 Playwright passaram em sequência com Node 26.15.0 e pnpm 12.28.0. O Node informou a precedência de `FORCE_COLOR` sobre `NO_COLOR`.
- O Playwright confirmou a reaplicação dos exemplos, a preservação dos campos com erro, o estado de envio, o bloqueio de envio duplicado e o foco na confirmação em H3. Exemplos, validação e confirmação também passaram com JavaScript desativado. A navegação por teclado percorre os novos campos nos testes de foco sob o cabeçalho.
- A revisão em Chromium usou exemplos a 1440, 390 e 320 px. O axe retornou zero violações em Contato nessas larguras. Os alvos de interação mediram pelo menos 48 px e as páginas ficaram sem rolagem horizontal.
- `pnpm content:check` retornou 1 pelas pendências da publicação definitiva: uso das imagens restrito à prévia, conteúdo institucional provisório, nome profissional, LinkedIn, destino do crédito, política e descrição de privacidade e domínio provisório. O site local mantém `noindex`.
