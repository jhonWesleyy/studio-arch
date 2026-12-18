# Studio Arch · 07.4 · Abertura da Fase 2

## Prompt para a nova sessão

```text
Inicie a Fase 2 do incremento 07.4 do Studio Arch no repositório principal em /Users/j-wes_dev/projetos/Studio Arch. A implementação foi autorizada pela IM07-126. Leia claude/handoff/INICIO-07.4-FASE-2.md integralmente e siga o roteiro e as fontes indicadas.

Confira a branch, o estado do Git e o acervo externo. Preserve o trabalho existente. Parta das Fases 1A a 1D aprovadas e comece pelo Bloco A. Implemente os blocos A, B e C, valide o resultado e atualize a documentação de continuidade. Não reabra decisões já tomadas. Se houver uma divergência material, explique o impacto e avance no que for independente.

Mantenha a execução local. Preserve as pendências reais de publicação e o noindex. Não faça commit de código, push ou deploy. Ao final, apresente as alterações, as verificações executadas, as limitações e as pendências em português.
```

## Roteiro para o Codex

1. Conferir `pwd`, `git status --short --branch` e o histórico recente. Usar o checkout principal. Ler [estado](../context/CURRENT_STATUS.md), [decisões](../governance/APPROVED_DECISIONS.md), [restrições](../governance/CONSTRAINTS.md), [aceite](../governance/ACCEPTANCE_CRITERIA.md) e [próximas ações](NEXT_ACTIONS.md). A IM07-126 registra a autorização. Consultar a [versão 0.10 do plano](../../docs/deliverables/stage-07-implementation/implementation-plan.md) e as referências de UX, design e arquitetura pertinentes. O código do 07.3b já existe.
2. Ler as fontes abaixo. Preservar o histórico das rodadas. Usar as decisões finais para resolver instruções preliminares.
3. Conferir as versões de Node e pnpm em `package.json` e as verificações de segurança da IM07-44. Aproveitar evidências já registradas para este incremento. Não atualizar dependências sem aprovação.

| Fonte | Usar na implementação |
|---|---|
| [1A · Briefing](../../docs/deliverables/stage-07-implementation/briefing-07.4.md) | Textos aprovados de cada seção, H1, Método, limites do Contato, SEO da decisão 49 e rodapé consolidado da decisão 54. |
| [1B · Portfólio](../../docs/deliverables/stage-07-implementation/portfolio-07.4.md) | Títulos, slugs, textos, localização regional, tipologia, “Ano do estudo” 2026, “área prevista”, ordem dos projetos e navegação circular. |
| [1C · Direção de arte](../../docs/deliverables/stage-07-implementation/direcao-de-arte-07.4.md) | Rodadas 18 a 20. Versões finais, ordem, recortes, textos alternativos por uso, avisos de IA e procedência. |
| [1D · Validação técnica](../../docs/deliverables/stage-07-implementation/validacao-tecnica-07.4.md) | Grafo JSON-LD, autoria, indexação, testes a atualizar e escopo dos blocos. |

### Bloco A · Dados, imagens e SEO

- Abrir `/Users/j-wes_dev/projetos/Studio Arch - Acervo/07.4/revisoes/curadoria-20.json`. Resolver os caminhos relativos a partir da pasta externa `07.4/`. Conferir IDs, revisões e hashes. O inventário prevalece sobre os estados preliminares das provas. Sem acesso a um arquivo, preservar a reserva e informar o caminho faltante.
- Substituir os dois projetos provisórios pelos quatro estudos em ordem Mata → Cidade → Litoral → Campo → Mata. Atualizar rotas, sitemap e testes. Cada capa .01 aparece uma vez, seguida das cinco vistas na ordem editorial. A mesa ocupa a 5ª posição na Mata, a 4ª no Litoral e a 3ª no Campo, contando a capa.
- Preparar somente derivados locais de entrega. Manter os 24 originais de 1536 × 1024 no acervo. Sem ampliação. Reutilizar 01.03 R01 como Hero e vista de galeria com textos distintos. Incluir a maquete do Campo no Estúdio. Excluir as duas provas de comparação, prompts e referências internas. Usar `ArchitecturalImage`, os limites da IM07-78 e as regras de carregamento do 07.3b.
- Usar os cinco recortes sociais conforme a autorização de uso. Enquanto pendentes, omitir imagens não liberadas de JSON-LD, Open Graph e Twitter e manter `summary`. Preservar `noindex` em meta e cabeçalho enquanto necessário. Não confundir disponibilidade local com autorização de divulgação.
- Implementar a IM07-126 e as oito verificações do plano §5 em `content:check`, separado do build. Manter a falha esperada por pendências reais documentada. Testar também os casos válidos e inválidos com dados de teste.

### Bloco B · Interface

- Compor Hero, Manifesto, Projetos, Método, Estúdio e Contato em Server Components, com rodapé e páginas individuais. Seguir superfícies, tipografia, espaçamentos e componentes existentes. No Hero, manter texto em área opaca separada e imagem 3:2. Conferir o nome acessível “Studio Arch — Arquitetura residencial contemporânea”.
- Evitar numeração duplicada no Método. Garantir um link por projeto com nome acessível igual ao título. Terminar cada estudo com “Próximo projeto” e no máximo um link simples “Contato”. Manter navegação sem JavaScript.
- Usar “visualizações conceituais” e a indicação de IA aprovada, fora das imagens. Omitir o e-mail se ausente. Manter marcadores para dados obrigatórios pendentes, sem inventar nome, LinkedIn, repositório ou domínio. Reservar a demonstração e seu convite para o 07.5, Motion para o 07.6 e a cena 3D para o 07.7.

### Bloco C · Verificação e entrega

Conferir as seis seções, quatro rotas de projeto, privacidade, 404, sitemap, metadados e dados estruturados. Testar teclado, foco, navegação sem JavaScript, telas estreitas e largas, compressão e estabilidade das imagens. Executar as verificações do plano, incluindo três ciclos de lint, tipos, formatação, build e testes, além dos testes de navegador aplicáveis. Comparar o CSS gerado. Registrar evidências, falhas e limitações. Distinguir os resultados do build e do `content:check`.

A liberação externa depende de titularidade, direitos de uso, créditos e autorização por imagem, identificação profissional, destino do crédito, domínio e demais requisitos de publicação. Antes de tornar o repositório público, revisar segredos no histórico, visibilidade de `claude/` e `docs/` e README como estudo de caso. Não realizar essas publicações durante o 07.4.
