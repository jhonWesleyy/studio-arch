# Studio Arch — 07.4 · Fase 1D · Rodada única

Aberta em 18/12/2026 pela IM07-125. Base documental da Fase 1C em `ba23f03`. A revisão técnica cobre a IM07-98, que complementa a IM07-57. O proprietário aprovou 01 A, 02 A e 03 A em 18/12/2026 (IM07-126). Fase 1D encerrada. A implementação começa em [nova sessão](../../../claude/handoff/INICIO-07.4-FASE-2.md). A publicação permanece pendente.

## 01 · Dados estruturados e autoria

**A — Aprovada.** Distinguir o site, o trabalho de desenvolvimento e os quatro estudos. A descrição SEO da principal continua sendo a decisão 49 do [briefing](briefing-07.4.md).

| Contexto | Identificador aprovado | Conteúdo |
|---|---|---|
| Principal | `/#site` | `WebSite` com nome, URL e idioma pt-BR. Remover a referência a `publisher` fictício. |
| Principal | `/#projeto-digital` | `CreativeWork` para o portfólio de desenvolvimento front-end, com nome, descrição aprovada, URL, idioma e `isPartOf` apontando a `/#site`. |
| Página individual | `/projetos/<slug>#projeto` | Conservar `CreativeWork`, nome, resumo, gênero conceitual, idioma, URL e imagens autorizadas sem duplicação. Retirar `creator` fictício. Manter `BreadcrumbList` e sua ordem. |

Usar URLs absolutas formadas a partir da origem canônica. Não emitir `Organization`, `#organizacao`, `Person`, nome provisório ou perfil sem autorização. Se houver autorização futura, vincular a autoria profissional ao trabalho digital, sem atribuir os estudos arquitetônicos ao desenvolvedor. O crédito visível da IM07-99 permanece independente.

O vocabulário [WebSite](https://schema.org/WebSite) é uma especialização de [CreativeWork](https://schema.org/CreativeWork). A ligação [isPartOf](https://schema.org/isPartOf) descreve composição. [creator](https://schema.org/creator) e [publisher](https://schema.org/publisher) identificam uma pessoa ou organização. Consulta em 18/12/2026.

**Código e regressões.** Em `src/lib/seo/json-ld.ts`, substituir o construtor de organização e eliminar suas referências. Ajustar `src/app/page.tsx` e conferir `src/app/projetos/[slug]/page.tsx`. Revisar `src/lib/seo/json-ld.test.ts`, `src/app/_components/json-ld.test.tsx` e `tests/seo.spec.ts`. Preservar os testes de escape de HTML e de separadores Unicode com entrada em um nó mantido. Testar os identificadores e vínculos, a ausência de atribuições fictícias e a integridade dos dados nas quatro rotas.

## 02 · Conteúdo, imagens e indexação

**A — Aprovada.** Manter a distinção entre aprovação editorial e autorização de divulgação. Usar o [inventário final](direcao-de-arte-07.4.md) e as [fichas aprovadas](portfolio-07.4.md).

- Substituir os marcadores editoriais resolvidos em `src/content/office.ts` e os dois projetos provisórios de `src/content/projects.ts`. Manter marcadores visíveis apenas para dados obrigatórios pendentes. Omitir e-mail opcional ausente. Não publicar links fictícios.
- Reutilizar 01.03 no Hero e na galeria com textos próprios. Tratar a maquete separadamente. No modelo atual, `src/content/status.ts` avalia escritório, projetos, capas, galerias e imagens sociais presentes. Cobrir também Hero e Estúdio conforme obrigatoriedade e evitar duplicar o estado da mesma vista.
- Manter pendentes as imagens sem liberação. Verificar que `isShareableImage` exclui conteúdo pendente de Open Graph, Twitter e JSON-LD. Usar `summary` sem imagem liberada. Com autorização, usar o recorte do Hero na principal e privacidade e as quatro capas nos estudos. Não confundir o recorte social com a imagem editorial.
- Preservar a decisão central de `noindex` na meta e no cabeçalho para URL provisória ou conteúdo obrigatório pendente. O `noindex` não restringe acesso público. Não enviar o acervo ao deploy antes da autorização.
- Criar `content:check` separado do build e obrigatório antes do deploy. Cobrir os oito grupos do [plano §5](implementation-plan.md) — arquivos e caminhos, capas e Hero, mínimo de quatro vistas distintas, dimensões, alternativas textuais, procedência e créditos, pendências e imagens sociais. Testar ausência, invalidez e sucesso com dados de teste. Documentar pendências reais sem mascará-las para obter sucesso.

## 03 · Passagem à implementação

**A — Aprovada.** Encerrar a Fase 1D com as escolhas acima e iniciar a Fase 2 do 07.4 no repositório principal.

1. Integrar conteúdo tipado, quatro estudos, rotas e imagens locais preparadas. Aplicar as decisões de autoria, indexação e validação do conteúdo junto com a atualização dos testes.
2. Compor Hero, Manifesto, Projetos, Método, Estúdio e Contato em Server Components. Integrar rodapé e páginas individuais. Conferir texto fora das imagens, H1 acessível, numeração única do Método, links dos projetos, navegação circular e uso sem JavaScript.
3. Verificar responsividade, foco, SEO, contingências das imagens e regressões das rotas. Executar as verificações do plano e registrar resultados. Reservar a interação do formulário para 07.5 e Motion para 07.6. Commit de código e publicação exigem autorização própria.

### Evidência anterior à implementação

Em 18/12/2026 o hook do commit documental executou `tsc --noEmit` com sucesso. A execução de `pnpm exec vitest run src/lib/seo src/content src/app/_components/json-ld.test.tsx` passou em 18 testes de seis arquivos. A suíte atual ainda espera a organização fictícia e confirma a necessidade de atualizar as expectativas. A validação da nova saída HTML e os testes de navegador ficam para o código implementado.
