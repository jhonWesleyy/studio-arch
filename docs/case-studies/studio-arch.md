# Studio Arch — Prime Edition

**JW.labs / Engineering · Case de engenharia front-end**

**Autor:** Jhonatta Morais  
**Natureza:** projeto autoral de portfólio, cenário fictício de arquitetura residencial  
**Recorte documentado:** 22/12/2026  
**Demonstração:** [studio-arch-two.vercel.app](https://studio-arch-two.vercel.app)  
**Código:** [github.com/jhonWesleyy/studio-arch](https://github.com/jhonWesleyy/studio-arch)

## 01. Executive Summary — Resumo executivo

Studio Arch é um estudo de como construir uma experiência editorial premium na web que combine narrativa visual, animações de interface e visualização 3D sem tornar o conteúdo dependente de JavaScript pesado. A solução usa Next.js, TypeScript, um design system próprio e camadas opcionais de motion e WebGL, validadas por testes automatizados e medições de desempenho.

**O diferencial técnico:** em vez de colocar animação e 3D no centro da arquitetura, o conteúdo vem primeiro. A experiência continua navegável quando efeitos são desativados ou indisponíveis.

Na auditoria de 22/12/2026, a prévia Prime Edition obteve mediana de 100 em Performance, Acessibilidade e Boas práticas do Lighthouse nos quatro cenários testados. São resultados de laboratório, não métricas de uso real. O projeto permanece uma prévia com `noindex`.

## 02. Problem Statement — Problema

Sites de arquitetura precisam transmitir materialidade, escala e atmosfera por meio de imagens, textos e composição. Quando uma experiência visual depende excessivamente de scripts, efeitos e ativos pesados, surge uma tensão entre riqueza estética, tempo de carregamento, acessibilidade e manutenção.

O desafio deste projeto foi investigar como entregar um site envolvente e tecnicamente sustentável, com:

- apresentação de projetos como narrativas, e não apenas uma galeria de imagens;
- transições e geometria 3D que complementem a leitura;
- comportamento previsível em dispositivos e condições de navegação diferentes;
- base de código organizada, verificável e preparada para evolução.

O problema foi formulado para um escritório fictício. Não houve contratação por um cliente, pesquisa com usuários reais ou validação comercial.

## 03. Research & Context — Pesquisa e contexto

Antes da implementação, foram definidos contexto, arquitetura, tokens, design system, estrutura de UX, motion e 3D. As decisões de framework, renderização, organização do código e qualidade foram registradas em 15 ADRs.

A direção editorial explora quatro residências brasileiras em contextos de mata, cidade, litoral e campo. O acervo contém seis visualizações conceituais por residência, construindo coerência entre texto, capa e galeria. As imagens foram geradas com IA e são identificadas como conceituais.

A investigação técnica incluiu um comparativo WebP × AVIF, testes de navegação sem JavaScript e diagnóstico de custo de JavaScript, WebGL e imagens. Os resultados orientaram a otimização das capas e a manutenção do WebP no recorte avaliado.

**Evidências:** [contexto mestre](../PROJECT%20MASTER%20CONTEXT.md) · [direção de arte](../deliverables/stage-07-implementation/direcao-de-arte-07.4.md) · [ADRs](../adr/README.md).

## 04. Requirements — Requisitos

| Requisito | Resposta de engenharia |
| --- | --- |
| Experiência editorial responsiva | Página inicial de seis seções, fichas individuais, imagens adaptativas e hierarquia tipográfica. |
| Interação progressiva | Motion e 3D carregados sob demanda; pôster e conteúdo disponível sem a camada de efeitos. |
| Acessibilidade | HTML semântico, skip link, foco gerenciado, teclado, reduced motion e testes com axe. |
| Performance | Evitar 3D no carregamento inicial, otimizar imagem de LCP e medir perfis desktop e mobile. |
| Manutenibilidade | TypeScript strict, design tokens, features isoladas, regras de dependência e ADRs. |
| SEO técnico | Metadados por rota, canônicas, dados estruturados, sitemap e robots; prévia deliberadamente não indexável. |
| Contato demonstrativo | Validação no servidor e resposta de demonstração, sem serviço externo de entrega ou banco de dados. |

Os requisitos de acessibilidade e desempenho são metas de engenharia com verificações documentadas; não equivalem a conformidade certificada. A especificação completa encontra-se na [arquitetura de UX](../deliverables/stage-04-ux-architecture/ux-architecture.md).

## 05. System Architecture — Arquitetura do sistema

A aplicação adota uma arquitetura feature-driven, server-first. `app/` funciona como raiz de composição; recursos compartilhados não dependem das features; o conteúdo é tipado e mantido separadamente.

```mermaid
flowchart TD
    U[Navegador] --> A[Next.js App Router]
    A --> F[Features de conteúdo]
    F --> D[Design system e componentes]
    F --> C[Conteúdo tipado]
    D --> T[Design tokens CSS]
    F --> M[Motion opcional]
    F --> W[Entrada lazy da cena 3D]
    M --> B[Ponte tipada de tokens]
    W --> B
    B --> T
    W --> G[Three.js / WebGL 2]
    F --> S[Server Action de contato]
    S --> V[Zod e proteções básicas]
    V --> R[Transporte simulado]
```

O diagrama resume as relações funcionais; não representa um grafo exato de imports. As regras de dependência estão descritas na [arquitetura base](../deliverables/stage-01-architecture/architecture-base.md) e implementadas em [`eslint.config.mjs`](../../eslint.config.mjs).

### Organização das rotas

| Rota | Responsabilidade |
| --- | --- |
| `/` | Experiência editorial, seleção de projetos, método e contato. |
| `/projetos/[slug]` | Ficha de projeto com capa, narrativa, galeria e próximo projeto. |
| `/privacidade` | Página informativa provisória; revisão pendente. |
| `/sitemap.xml`, `/robots.txt` | Controle técnico de descoberta e indexação. |
| Rotas inexistentes e falhas | Estados de 404 e erro próprios. |

A Vercel hospeda a aplicação Next.js. Não há uma API independente, banco de dados, autenticação ou arquitetura de microsserviços; isso evita complexidade que não atende ao escopo.

## 06. Technology Stack — Stack tecnológica

| Camada | Tecnologia | Finalidade |
| --- | --- | --- |
| Aplicação | Next.js 16.5.2 e React 19 | App Router, Server Components e navegação. |
| Linguagem | TypeScript 6, modo strict | Contratos explícitos e segurança de tipos. |
| Estilização | Tailwind CSS v4 e CSS | Layout responsivo e sistema de tokens. |
| Motion | GSAP 3.15.1, ScrollTrigger, CSS e View Transitions | Interações, entradas e continuidade visual. |
| Visualização | Three.js 0.187.0 e React Three Fiber 9.8.2 | Cena procedural renderizada sob demanda. |
| Validação | Zod 4 e Server Actions | Tipagem e validação nas fronteiras. |
| Testes | Vitest, Testing Library, Playwright e axe-core | Comportamento, integração e acessibilidade automatizada. |
| Diagnóstico | Lighthouse | Métricas de performance e auditoria de páginas. |
| Entrega | Git, pnpm, Vercel | Reprodutibilidade, versionamento e prévia pública. |

[Manifesto de dependências e scripts](../../package.json).

## 07. Engineering Decisions — Decisões de engenharia

| Decisão | Benefício | Trade-off |
| --- | --- | --- |
| Server Components por padrão | Menos lógica de interface executada no cliente; conteúdo entregue mesmo sem efeitos. | Delimitar explicitamente as fronteiras entre servidor e cliente. |
| Arquitetura por feature | Responsabilidades localizadas e menor acoplamento entre seções. | Mais disciplina nas fronteiras e organização de contratos. |
| Design tokens em CSS + ponte tipada | Consistência entre interface, motion e materiais da cena 3D. | Manter sincronizados contratos de tokens e valores CSS. |
| GSAP carregado após `load`, em período ocioso | Reduz competição com a experiência inicial. | Efeitos podem não estar prontos imediatamente; o conteúdo estável tem prioridade. |
| Three.js isolado e lazy | Evita custo inicial de WebGL e permite degradação para pôster. | Exige controle de ciclo de vida, suporte do dispositivo e testes de fallback. |
| WebP e preload responsivo | Equilibra qualidade visual, peso e latência de geração no ambiente avaliado. | AVIF apresentou menor tamanho em testes, mas teve diferenças de detalhe e tempo de geração. |

O registro formal e as alternativas analisadas estão em [ADR-001 a ADR-015](../adr/README.md).

## 08. Implementation — Implementação

### Design system e narrativa

Tokens primitivos, semânticos e de componentes organizam cor, espaço, tipografia e movimento. Primitives e componentes de layout reutilizáveis sustentam as seis seções; o catálogo tipado de projetos associa imagens, textos, créditos e metadados a cada residência.

Código: [`styles/tokens/`](../../src/styles/tokens/) · [`components/`](../../src/components/) · [`content/`](../../src/content/).

### Motion e navegação

O provider importa o runtime GSAP sob demanda após o carregamento inicial, respeitando a preferência de movimento reduzido. A capa pode usar View Transitions na navegação por cliente; quando a transição não se aplica, a navegação é direta. Os efeitos não são pré-requisitos para ler ou acessar projetos.

Código: [`motion/`](../../src/motion/) · [`features/projects/motion/`](../../src/features/projects/motion/).

### Cena 3D procedural

Na seção Método, o volume é construído a partir de geometria procedural e acompanha o progresso de rolagem. A cena só é preparada em condições elegíveis: tela larga, ponteiro fino, WebGL 2 disponível e sem preferência de movimento reduzido ou economia de dados detectada. Há controle de pausa, retorno para uma imagem estática quando necessário e liberação de recursos ao desmontar a cena. A renderização é sob demanda, não um loop contínuo.

Código: [`three/`](../../src/three/) · [`method-scene-column.tsx`](../../src/features/method/components/method-scene-column.tsx).

### Contato e deploy

O formulário permite preencher exemplos, validar campos e simular uma submissão via Server Action. Um transporte independente devolve apenas uma confirmação simulada. O LinkedIn direciona o visitante ao desenvolvedor real; a Vercel hospeda a prévia com `noindex` deliberado.

Código: [`features/contact/`](../../src/features/contact/) · [`next.config.ts`](../../next.config.ts).

## 09. Security Considerations — Segurança e privacidade

- Validação de entradas no servidor, inclusive quando o formulário é usado sem JavaScript.
- Honeypot, intervalo mínimo de preenchimento e limitador de requisições com memória limitada, adequados à demonstração.
- Configuração pública validada com Zod e separação entre configuração pública e possíveis segredos futuros.
- Nenhuma entrega de mensagens ou persistência de envios implementada; o formulário orienta o uso de dados fictícios.
- Testes para validação, proteção do formulário e serialização de dados estruturados.

**Limites:** o limitador em memória é local à instância de execução, não um rate limiter distribuído. Não houve pentest, certificação de segurança ou revisão jurídica da política de privacidade. Uma eventual integração de contato real exigiria reavaliação de abuso, armazenamento de dados, retenção e privacidade. `noindex` não é um controle de acesso.

Evidências: [`protection.ts`](../../src/features/contact/protection.ts) · [`submission.ts`](../../src/features/contact/submission.ts) · [`public-env-schema.ts`](../../src/lib/env/public-env-schema.ts).

## 10. Testing & Validation — Testes e validação

A estratégia combina testes de funções e componentes no Vitest, cenários de navegador no Playwright e verificações automatizadas de acessibilidade com axe. As suítes abrangem navegação, foco, SEO, imagens, formulário, reduced motion, fallback sem JavaScript e perda de contexto WebGL.

A rodada registrada de validação da Prime Edition em 22/12/2026 aprovou lint, tipos, formatação, build de produção, 349 testes unitários e 102 testes Playwright. Esse registro corresponde à rodada documentada, não é uma contagem atribuída automaticamente a commits posteriores. Na preparação deste case, uma nova execução de `pnpm test` confirmou 350 testes aprovados em 35 arquivos; a suíte E2E e o Lighthouse não foram reexecutados nesta revisão documental.

[Registro de validação](../../claude/memory/CHANGE_HISTORY.md#2026-12-22--validação-da-prime-edition) · [Suíte E2E](../../tests/) · [Configuração Playwright](../../playwright.config.ts).

Reprodução conforme o [README](../../README.md). Para testes de navegador, a instalação de Chromium e WebKit é necessária.

## 11. Results & Limitations — Resultados e limites

### Auditoria da prévia pública

Lighthouse 13.9.1, Chrome 159, em 22/12/2026, mediana de três rodadas por cenário com throttling simulado:

| Página | Perfil | Performance | Acessibilidade | Boas práticas | SEO | LCP | CLS |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Inicial | Desktop | 100 | 100 | 100 | 69 | 429 ms | 0 |
| Inicial | Mobile | 100 | 100 | 100 | 69 | 1.585 ms | 0,001 |
| Casa na Cota das Copas | Desktop | 100 | 100 | 100 | 69 | 551 ms | 0 |
| Casa na Cota das Copas | Mobile | 100 | 100 | 100 | 69 | 1.446 ms | 0,001 |

Performance variou entre 99 e 100 nas 12 rodadas. A nota de SEO reflete a restrição de rastreamento intencional da prévia (`noindex`).

### Otimização mensurável das imagens

Na reauditoria local anterior à Prime Edition, a capa de Casa na Cota das Copas ganhou preload responsivo, prioridade alta e larguras mais adequadas. Comparação entre medianas de três rodadas por perfil no mesmo ambiente de laboratório:

| Métrica | Antes | Depois | Variação |
| --- | ---: | ---: | ---: |
| LCP da ficha mobile | 2.781 ms | 2.329 ms | −16,3% |
| LCP da ficha desktop | 825 ms | 684 ms | −17,1% |
| Peso da capa mobile | 93.400 B | 72.368 B | −22,5% |
| Peso da capa desktop | 401.186 B | 237.190 B | −40,9% |

As porcentagens de LCP foram calculadas a partir das medianas registradas; a auditoria pública e a reauditoria local são ambientes distintos, portanto não constituem uma comparação causal entre versões.

### Custo da camada 3D

Na medição do incremento inicial de 3D, nenhum script de Three.js foi servido inicialmente. Os scripts sob demanda observados após GSAP chegaram a 187,1 KB em gzip (155,2 KB em Brotli), abaixo do orçamento de 220 KB especificado para essa camada. Essa medição histórica não representa o bundle total da aplicação.

**Fontes de evidência:** [Lighthouse, otimização e comparação de formatos](../deliverables/stage-08-performance/lighthouse-and-image-formats.md) · [diagnóstico do Método](../deliverables/stage-08-performance/baseline-method.md) · [registro do incremento 3D](../../claude/memory/CHANGE_HISTORY.md#2026-12-21--implementação-inicial-do-volume-3d-do-método).

**Limitações:** métricas de laboratório não substituem Core Web Vitals de campo; axe e Lighthouse não substituem avaliação humana com tecnologias assistivas. A publicação definitiva depende de domínio, revisão de conteúdo e autorização de uso. Não há métricas de conversão, redução de custos comerciais ou satisfação de clientes.

## 12. Lessons Learned — Aprendizados

1. **Experiência visual e performance precisam ser projetadas juntas.** A imagem principal, seu tamanho e sua prioridade tiveram efeito mensurável no LCP; otimização não se resume ao JavaScript.
2. **Efeitos progressivos reduzem dependências críticas.** Motion e 3D puderam enriquecer a experiência sem exigir sua execução para acessar o conteúdo.
3. **Design tokens são contratos de engenharia.** A mesma referência de estilo pode orientar CSS, animações e renderização 3D quando existe uma ponte tipada.
4. **O menor arquivo não é o único critério.** O AVIF reduziu bytes em laboratório, mas a comparação também registrou trade-offs de geração e fidelidade em relação ao WebP.
5. **Testes precisam avaliar degradação.** Reduced motion, ausência de JavaScript, perda de contexto WebGL e transições de navegação exigem cenários específicos.

## 13. Roadmap — Próximos passos

- Reavaliar as pendências de performance e realizar QA em aparelho físico e com leitor de tela.
- Resolver as pendências do `content:check`, da política de privacidade, do domínio e da autorização de publicação definitiva.
- Repetir a auditoria antes da publicação indexável e avaliar métricas de campo se houver volume de tráfego suficiente.
- Considerar contato real apenas se houver necessidade, com controles adequados de privacidade, segurança e operação.

O andamento formal e os gates continuam definidos exclusivamente no [estado vigente](../../claude/context/CURRENT_STATUS.md). Este case não altera o roadmap aprovado.

## 14. Source Code — Código e evidências

- [Demonstração pública](https://studio-arch-two.vercel.app)
- [Repositório GitHub](https://github.com/jhonWesleyy/studio-arch)
- [README e instruções de execução](../../README.md)
- [Arquitetura base](../deliverables/stage-01-architecture/architecture-base.md)
- [Registro de decisões (ADRs)](../adr/README.md)
- [Relatório Lighthouse e imagens](../deliverables/stage-08-performance/lighthouse-and-image-formats.md)
- [LinkedIn do autor](https://www.linkedin.com/in/jhonattawesley-lm97/)

O código está publicamente disponível, sem licença de reutilização declarada no repositório. O uso das imagens permanece restrito ao que foi autorizado para a prévia.

---

### Resumo para o card do portfólio JW.labs

**Studio Arch — Prime Edition**  
**Categoria:** Engineering / Front-end Engineering  
**Descrição:** Experimento de engenharia front-end que combina arquitetura server-first, design system próprio, animações progressivas e visualização 3D procedural. A prévia pública alcançou mediana de 100 em Performance, Acessibilidade e Boas práticas no Lighthouse nos quatro cenários de laboratório auditados em 22/12/2026.  
**Tecnologias:** Next.js · TypeScript · Tailwind CSS · GSAP · Three.js · Playwright  
**Links:** [Ver demonstração](https://studio-arch-two.vercel.app) · [Acessar código](https://github.com/jhonWesleyy/studio-arch)
