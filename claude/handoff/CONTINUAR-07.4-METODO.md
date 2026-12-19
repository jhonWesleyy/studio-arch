# Studio Arch · 07.4 · Continuidade no Claude Code · 19/12/2026

Retome em português brasileiro no checkout principal `/Users/j-wes_dev/projetos/Studio Arch`. Leia o [estado](../context/CURRENT_STATUS.md), as [decisões](../governance/APPROVED_DECISIONS.md), [restrições](../governance/CONSTRAINTS.md), [critérios](../governance/ACCEPTANCE_CRITERIA.md) e [próximas ações](NEXT_ACTIONS.md). O [roteiro de abertura](INICIO-07.4-FASE-2.md) e o [registro de execução](../../docs/deliverables/stage-07-implementation/execucao-07.4.md) são referências históricas. Não reiniciar a implementação.

## Ponto exato de retomada

O proprietário autorizou aplicar seis refinamentos do Método e pediu a comparação antes/depois. Ela já foi apresentada. **Aguardar a avaliação do resultado visual do Método.** Se a mensagem de retomada já trouxer uma decisão, respeitá-la. Até nova orientação, não alterar o código, não avançar para Estúdio e não fazer commit, push ou deploy. Preservar Hero, Manifesto e Projetos aprovados. O sublinhado permanente foi rejeitado nos títulos dos projetos e mantido em “Ver projetos” no Hero.

Em `src/features/method/components/method.tsx`, a seção usa espaçamento compacto de 96/64 px, grade desktop 4 + 6, quebras automáticas, descrições móveis de 16 px, intervalos móveis de 32/40 px e numeração alinhada à primeira linha. Mantidos os cinco textos e os H3 acessíveis. Recomendação apresentada ao proprietário — manter os 16 px, com entrelinha de 25,6 px e contraste medido de 13,5:1. Em 320 px, “espacial” fica alinhada sob “Organização”. Pendente conferência em aparelho físico e com leitor de tela.

## Ambiente e evidências

- Conferir `pwd`, `git status --short --branch` e `git log -1 --oneline`. Na passagem, `main` em `6e75264`, sem alterações preparadas para commit. A implementação inteira da Fase 2 está local, incluindo arquivos novos fora do índice, imagens e testes. Um clone ou apenas `git diff` não recupera esse trabalho. Não limpar, restaurar ou trocar de checkout.
- Site local em <http://127.0.0.1:3000/#metodo>. Conferir se ainda responde. Se necessário, usar `pnpm start -H 127.0.0.1 -p 3000` com o build validado. Se faltar o build, rodar `pnpm build` antes. Node 26.15.0 e pnpm 12.28.0. Evitar rodar typecheck enquanto o Next regenera `.next/types`.
- Capturas locais fora do Git em `/Users/j-wes_dev/.codex/visualizations/2026/12/18/01a28b6b-89d7-7231-b2c2-7a96da67054a/`. Abrir `comparacao-metodo-desktop.png`, `comparacao-metodo-celular.png` e as variantes `-passagem.png`. Há também notebook, tablet e compacto. As imagens `comparacao-metodo-celular-leitura.png` e `comparacao-metodo-compacto-leitura.png` isolam a comparação de 20 e 16 px. As versões individuais usam `metodo-*` e `novo-metodo-*`.
- Após Método, build, lint, tipos, formatação, 328 testes Vitest e 81 Playwright passaram. Os três ciclos anteriores foram realizados antes da revisão visual. Repetir a validação do plano ao fechar o incremento. `pnpm content:check` é separado e tem falha esperada pelas pendências reais.
- Manter marcadores e noindex. Acervo externo em `/Users/j-wes_dev/projetos/Studio Arch - Acervo/07.4/revisoes/curadoria-20.json`. Não divulgar imagens sem liberação. Preservar as fronteiras de formulário (07.5), Motion (07.6) e 3D (07.7).

Quando o proprietário pedir a próxima revisão, analisar apenas a seção indicada e sua transição com a anterior no desktop e celular. Apresentar recomendações antes de editar. Após autorização, aplicar com tokens existentes e mostrar comparações nas mesmas resoluções. Não presumir aceite.
