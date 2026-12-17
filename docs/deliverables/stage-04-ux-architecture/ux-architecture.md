# Etapa 04 — UX Architecture

## 1. Status, versão, escopo e fontes

**Status:** Arquitetura de UX aprovada no G4 em 2026-11-30. Acréscimo aprovado na Etapa 07.

**Versão:** 1.4 — 2026-12-17

<details>
<summary>Status e versão anteriores à revisão de 2026-12-17</summary>

**Status:** aprovado pelo usuário; gate "narrativa aprovada" aceito em 2026-11-30 (registro G4)  
**Versão:** 1.3  

</details>

**Data:** 2026-11-30  
**Etapa:** 04 — UX Architecture  
**Gate:** narrativa aprovada  
**Aprovador do gate:** usuário, proprietário do projeto  
**Autor:** UX Strategy Agent (`docs/agents/01-ux-strategy-agent.md`), coordenado pelo Project Orchestrator (`docs/agents/00-project-orchestrator.md`)

> Esta proposta define jornada, storytelling, arquitetura de informação, estrutura de seções, navegação, fluxo de conversão e modelo de conteúdo. Não define tecnologia, animação, cenas 3D, código nem valores de token. Em 2026-11-30 o usuário decidiu os itens UX04-01 a UX04-15 da seção 13, todos pela recomendação (`claude/governance/APPROVED_DECISIONS.md`); as seções 4 a 12 refletem essas decisões. O gate foi aceito pelo usuário na mesma data (seção 18). Textos marcados como *rascunho de tom, não aprovado* e marcadores `[CONTEÚDO: …]` continuam sem aprovação.

### Escopo

| Dentro desta etapa | Fora desta etapa (etapa responsável) |
|---|---|
| Jornada, personas, sitemap e rotas em nível de UX | Tecnologias e bibliotecas (07) |
| Arco narrativo, ordem e estratégia das seções | Timelines, durações, gatilhos e efeitos de animação (05) |
| Navegação, cabeçalho, menu, rodapé | Cenas, câmeras, materiais e iluminação 3D (06) |
| Requisitos do formulário de contato | Backend, envio, armazenamento e notificação (07) |
| Estrutura do conteúdo (`src/content`) | Formato de arquivo e fonte técnica do conteúdo (07) |
| Itens condicionais do Design System e TC-03 | Componentes React, CSS, nomes de props (07) |
| Requisitos de SEO e acessibilidade em nível de UX | Implementação de metadados e dados estruturados (07); domínio (07, R-3) |

### Convenções deste documento

- `[CONTEÚDO: descrição]`: informação real do escritório que não existe no workspace. Cada marcador está na lista da seção 10.
- *Rascunho de tom, não aprovado*: exemplo de texto de marca para indicar direção. Não é conteúdo final.
- **Gancho 05 / Gancho 06**: intenção narrativa registrada para a Etapa 05 (motion) ou 06 (3D), sem técnica.
- "Studio Arch" é o nome do escritório (IM07-59).

### Fontes

- Visão, objetivos, público, posicionamento, diretrizes: [Contexto Mestre, seções 01 a 10, 26 e 27](../../PROJECT%20MASTER%20CONTEXT.md).
- Objetivos e gate da etapa: [Roadmap, Etapa 04](../../PROJECT%20ROADMAP.md).
- Features por seção: [ADR-004](../../adr/ADR-004-arquitetura-feature-driven.md). SEO: [ADR-009](../../adr/ADR-009-seo-requisito-estrutural.md). Direção de experiência: [ADR-011](../../adr/ADR-011-experiencia-premium-minimalista.md).
- Inventário, acessibilidade e guidelines visuais: [`design-system.md`](../stage-03-design-system/design-system.md), versão 1.0, seções 4, 7, 8 e 14.
- Estrutura alvo, grafo de dependências, decisões adiadas: [`architecture-base.md`](../stage-01-architecture/architecture-base.md), seções 4.1, 5.4 e 7.
- Tokens citados por nome: [`design-tokens.md`](../stage-02-design-tokens/design-tokens.md), versão 1.1.
- Status de aprovação: [`APPROVED_DECISIONS.md`](../../../claude/governance/APPROVED_DECISIONS.md).

### Respostas de briefing do usuário (2026-11-14)

Insumos fornecidos pelo usuário na Fase 1. Orientam a proposta; não são aprovação das propostas da seção 13 nem do gate.

| Pergunta | Resposta |
|---|---|
| a) Páginas | Página única mais páginas individuais de projeto |
| b) Idioma | Somente português; conteúdo estruturado para receber outro idioma no futuro, sem rotas por idioma agora |
| c) Materiais | Nenhum material disponível; todo conteúdo do escritório como `[CONTEÚDO: …]` |
| d) Qualificação do lead | Além de nome e e-mail: tipo de projeto, localização, prazo previsto e faixa de investimento. Canais além do formulário: e-mail e WhatsApp |
| e) LGPD | Aviso de privacidade com link para a política, sem checkbox |
| f) Ordem das seções | Pode ser proposta, mantendo as seis seções |
| g) Métrica de sucesso | A definir; medição na Etapa 10 |

## 2. Problema e objetivos

### Problema

Um cliente de alto padrão escolhe um escritório de arquitetura por confiança: precisa sentir que o escritório entende de espaço, material e luz, que já executou obras do porte que ele imagina e que o processo é controlado. Sites de arquitetura costumam falhar de duas formas: portfólio sem contexto (imagens soltas, sem explicar o que o escritório faz) ou excesso de efeito que esconde o trabalho. Nos dois casos, o visitante não encontra razão nem caminho claro para iniciar uma conversa, e o escritório recebe contatos pouco qualificados.

### Objetivos da experiência, ligados aos objetivos de negócio (contexto mestre, seção 02)

| Objetivo de UX | Objetivo de negócio servido |
|---|---|
| O visitante entende em segundos o que o escritório faz e para quem | Diferenciar da concorrência; aumentar percepção de valor |
| A obra construída é a principal prova: fotografia em escala, com ficha e contexto | Comunicar autoridade; demonstrar excelência técnica; demonstração de projetos executados |
| O processo de trabalho é explicado de forma que reduz a sensação de risco | Apresentação de metodologia; aumentar percepção de valor |
| As pessoas e a postura do escritório aparecem sem autopromoção | Construção de branding; fortalecimento institucional |
| O contato é fácil de achar, curto o bastante para ser concluído e informativo o bastante para qualificar | Gerar leads qualificados |
| Cada projeto tem página própria indexável | Aquisição orgânica (ADR-009); demonstração de projetos executados |

### Métrica de sucesso

**A definir** (resposta g). Nenhuma meta numérica aprovada. A seção 13 (UX04-15) propõe indicadores para a Etapa 10 medir; números só com definição do usuário.

## 3. Personas e jornadas

As personas derivam somente do contexto mestre, seção 05. Não há pesquisa com usuários no workspace; as jornadas são hipóteses de UX a validar com o escritório.

### 3.1 Público principal — cliente residencial de alto padrão

Pessoa ou família que pretende construir ou reformar uma residência com investimento a partir de R$ 800 mil, podendo chegar a múltiplos milhões. Busca um escritório cuja linguagem combine com a casa que imagina. Valoriza discrição, qualidade e confiança no processo. Costuma chegar por indicação, busca pelo nome do escritório, publicação ou rede social.

| Passo | Intenção | Dúvida | O que a página responde |
|---|---|---|---|
| 1. Chegada (Hero) | Confirmar que chegou ao escritório certo | "Que tipo de arquitetura eles fazem?" | Nome, posicionamento em uma frase e uma imagem que represente a obra |
| 2. Postura (Manifesto) | Saber se há afinidade | "Eles pensam como eu sobre espaço e casa?" | Texto curto com a visão do escritório |
| 3. Prova (Projects) | Ver obras comparáveis à sua | "Já fizeram algo do porte e do estilo que eu quero?" | Seleção de projetos com tipologia, local e ano; página de cada projeto com imagens e ficha |
| 4. Aprofundamento (página de projeto) | Avaliar qualidade e detalhe | "Como resolvem materiais, luz, implantação?" | Sequência de imagens, texto do projeto e ficha técnica |
| 5. Processo (Method) | Entender como seria trabalhar juntos | "Quanto controle terei? Quais etapas?" | Etapas do trabalho, em ordem, com o que acontece em cada uma |
| 6. Pessoas (Studio) | Saber com quem vai falar | "Quem são? Têm experiência?" | Apresentação do escritório e das pessoas, sem números inventados |
| 7. Conversa (Contact) | Iniciar contato sem compromisso | "O que preciso informar? Vão me responder?" | Formulário curto com campos explicados, e-mail e WhatsApp, prazo de retorno |

### 3.2 Público secundário — corporativo, investidores, incorporadoras e parceiros

Decisores profissionais avaliando o escritório para projetos corporativos, empreendimentos ou parcerias. Leem com objetividade: tipologia, escala, capacidade técnica, processo e contato direto.

| Passo | Intenção | Dúvida | O que a página responde |
|---|---|---|---|
| 1. Chegada (Hero) | Identificar o escritório e seu foco | "Atendem projetos além de residências?" | Posicionamento; `[CONTEÚDO: tipologias atendidas]` |
| 2. Varredura (Projects) | Filtrar mentalmente por tipologia e escala | "Têm portfólio relevante para o meu caso?" | Tipologia, local, ano e área visíveis em cada projeto, sem exigir abrir a página |
| 3. Verificação (página de projeto) | Confirmar capacidade técnica | "Qual escopo, área e status?" | Ficha técnica completa |
| 4. Processo (Method) | Avaliar previsibilidade | "O processo é compatível com o nosso?" | Etapas e entregas |
| 5. Contato direto (Contact) | Falar com a pessoa certa | "Qual o canal mais rápido?" | Formulário com tipo de projeto; e-mail e WhatsApp visíveis |

O público secundário pode pular Manifesto e Studio. Por isso o cabeçalho leva direto a Projetos, Método e Contato (seção 7).

## 4. Sitemap e rotas (nível de UX)

Decisão UX04-02 (2026-11-30). Caminhos em português; a implementação das rotas é da Etapa 07.

```text
/                         Página principal (seis seções)
  #projetos               âncora — Projects
  #metodo                 âncora — Method
  #estudio                âncora — Studio
  #contato                âncora — Contact
  #conteudo               alvo do SkipLink (conteúdo principal)
/projetos/<slug>          Página de projeto (uma por projeto publicado)
/privacidade              Política de privacidade
(página 404)              Página não encontrada
(página de erro)          Falha inesperada
```

| Página | Propósito | Indexável |
|---|---|---|
| Principal | Narrativa completa e conversão | Sim |
| Projeto | Aprofundar um projeto; entrada orgânica por busca | Sim |
| Política de privacidade | Exigência do aviso LGPD do formulário | Sim |
| 404 | Recuperar o visitante perdido | Não |
| Erro | Informar falha e oferecer caminho de volta | Não |

Não há página-índice de projetos (`/projetos`) na v1: a seção Projects da página principal cumpre esse papel. Hero, Manifesto e Studio não recebem âncora no menu; Manifesto e Hero não são destinos de navegação. Studio tem âncora para o menu completo e para o rodapé.

## 5. Arquitetura narrativa (storytelling)

### Arco

A página é um percurso arquitetônico: **chegada → postura → obra → processo → pessoas → conversa**. Primeiro o visitante entra no espaço (impressão), depois entende o pensamento, vê a prova, compreende o método, conhece quem faz e só então é convidado a conversar. O contato é a conclusão natural, não uma interrupção: não há chamadas agressivas espalhadas pela página (contexto mestre, seção 03: sem marketing agressivo).

### Ordem decidida (UX04-01, 2026-11-30): a do roadmap

| # | Seção | Ideia central | Por que nesta posição |
|---|---|---|---|
| 1 | Hero | "Este é o escritório e esta é a arquitetura que ele faz." | Primeira impressão e identificação; carrega o único H1 |
| 2 | Manifesto | "É assim que pensamos espaço." | Breve pausa que dá sentido às imagens que vêm depois; sem ela, Projects vira galeria sem autoria |
| 3 | Projects | "Isto foi construído." | A prova principal, logo após a promessa; o visitante não precisa rolar muito para ver obra |
| 4 | Method | "É assim que conduzimos cada projeto." | Responde à dúvida que surge depois do desejo despertado pelos projetos: como seria comigo? |
| 5 | Studio | "Somos estas pessoas." | Humaniza antes do pedido de contato; reforça confiança |
| 6 | Contact | "Vamos conversar sobre o seu projeto." | Conclusão do arco; a decisão já foi preparada pelas seções anteriores |

Alternativa não escolhida: Projects antes de Manifesto (Hero → Projects → Manifesto → …), para quem chega querendo ver obra imediatamente. Custo: o Manifesto perde o papel de chave de leitura e fica entre prova e processo.

## 6. Estratégia por seção

Regras comuns:

- Cada seção é uma região nomeada pelo próprio heading (`Section`, design-system.md, seção 4.3) e usa `Container` e, quando há colunas, `Grid`.
- Nenhuma seção depende de animação para ser compreendida (design-system.md, seção 7.5; architecture-base.md, seção 5.6).
- Texto nunca fica sobre fotografia: texto e imagem ocupam áreas distintas, com texto sobre superfície opaca (design-system.md, seção 8; ver UX04-12).
- Superfícies propostas por seção em UX04-11.

### 6.1 Hero (`features/hero`)

| Item | Proposta |
|---|---|
| Propósito | Identificação imediata e primeira impressão de qualidade |
| Mensagem principal | Nome do escritório e posicionamento em uma frase. *Rascunho de tom, não aprovado:* "Arquitetura residencial de alto padrão, desenhada a partir da luz e do lugar." |
| Conteúdo | `[CONTEÚDO: nome do escritório]`; `[CONTEÚDO: frase de posicionamento]`; `[CONTEÚDO: imagem principal de projeto, com texto alternativo]` |
| Hierarquia | **H1** único da página principal: nome do escritório com o descritor de atividade (UX04-09). A frase de posicionamento é parágrafo, não heading |
| Componentes | `Section`, `Container`, `Grid`, `Link` (`standalone`) |
| Chamada para ação | Discreta, opcional: link "Ver projetos" para `#projetos`. Nenhum botão de contato no Hero (evita tom agressivo; o cabeçalho já dá acesso a Contato) |
| Estados | Imagem indisponível: o texto permanece completo e legível; a área da imagem mantém a proporção sem quebrar o layout |
| Gancho 05 | Entrada lenta e contemplativa que conduz o olhar do nome para a obra |
| Gancho 06 | Possível presença espacial (volume, luz, material) que antecipe a linguagem do escritório; nunca no lugar do H1 nem da fotografia real |

### 6.2 Manifesto (`features/manifesto`)

| Item | Proposta |
|---|---|
| Propósito | Expressar a postura do escritório e dar chave de leitura para os projetos |
| Mensagem principal | A visão do escritório sobre espaço, matéria e vida. *Rascunho de tom, não aprovado:* "Uma casa começa antes do desenho: no terreno, na luz, no modo de viver de quem vai habitá-la." |
| Conteúdo | `[CONTEÚDO: texto do manifesto, recomendado entre 40 e 120 palavras]` |
| Hierarquia | **H2**: título da seção. Pode ser visualmente discreto, mas existe no documento (*rascunho de tom, não aprovado:* "Manifesto" ou "Como pensamos") |
| Componentes | `Section` (`inverse`, UX04-11), `Container` (`reading`) |
| Chamada para ação | Nenhuma |
| Estados | Não se aplica (conteúdo estático) |
| Gancho 05 | Leitura em ritmo controlado, frase a frase, como uma pausa na rolagem. Risco: texto fragmentado ou rolagem presa; o texto deve ser legível inteiro, de uma vez, sem motion |
| Gancho 06 | Nenhum |

### 6.3 Projects (`features/projects`) — seção da página principal

| Item | Proposta |
|---|---|
| Propósito | Prova principal de autoridade e excelência técnica |
| Mensagem principal | "Isto foi construído": obras reais, em escala, com contexto mínimo |
| Conteúdo | Todos os projetos publicados (curadoria recomendada de 4 a 8, UX04-03). Por projeto: imagem de capa com texto alternativo, título, local, ano e tipologia. `[CONTEÚDO: projetos selecionados]` |
| Apresentação | Sequência editorial vertical, alternando composições na grade (largura total, meia largura, deslocamentos). Cada projeto é uma composição de imagem e texto **sem moldura de card** (sem borda, sombra ou fundo próprio). Sem carrossel, sem filtros, sem contagem de projetos |
| Hierarquia | **H2**: título da seção (*rascunho de tom, não aprovado:* "Projetos"). **H3**: título de cada projeto |
| Componentes | `Section`, `Container`, `Grid`, `Link` (`standalone`) |
| Chamada para ação | Cada projeto é um único link para sua página; o nome acessível do link é o título do projeto. Não há "ver mais" genérico |
| Estados | Nenhum projeto publicado: a seção não é exibida e o link "Projetos" sai do cabeçalho (estado vazio só de conteúdo; não deve ocorrer em produção). Imagem indisponível: título e metadados continuam visíveis e o link continua funcional |
| Gancho 05 | Revelar escala e proporção das imagens à medida que entram; transição que dê continuidade entre a imagem na lista e a abertura da página do projeto. Risco: atrasar a leitura ou sequestrar a rolagem |
| Gancho 06 | Nenhum recomendado: a fotografia real é a prova; 3D aqui competiria com ela |

### 6.4 Página de projeto (`features/projects`, rota `/projetos/<slug>`)

Decisão UX04-04 (2026-11-30).

| Bloco | Conteúdo | Heading |
|---|---|---|
| Abertura | Título do projeto, local, ano, tipologia; imagem de capa | **H1**: título do projeto |
| Ficha técnica | Local, ano, status (concluído / em andamento), tipologia, área `[CONTEÚDO]`; créditos de fotografia; colaboradores, se houver | **H2** (*rascunho de tom, não aprovado:* "Ficha técnica"). Lista de pares termo–valor |
| Texto do projeto | Descrição editorial `[CONTEÚDO: 100 a 400 palavras por projeto]` | **H2** (*rascunho de tom, não aprovado:* "Sobre o projeto") |
| Sequência de imagens | Imagens em ordem narrativa, em composições na grade, com legenda opcional. Sem lightbox: as imagens já são exibidas em tamanho grande | Sem heading próprio; legendas como texto |
| Continuação | Link para o próximo projeto (com título) e para voltar a Projetos (`/#projetos`) | **H2** (*rascunho de tom, não aprovado:* "Próximo projeto") |
| Chamada para contato | Frase curta e link para `/#contato` | Parte do bloco de continuação, sem heading extra |

Componentes: `Section`, `Container` (`content` e `reading` para o texto), `Grid`, `Link` (`standalone`; o link de contato pode adotar a aparência `secondary` de `Button`).

Estados: slug inexistente → página 404 (seção 4). Projeto sem área ou colaboradores: o par é omitido da ficha, nunca mostrado vazio.

Gancho 05: sequência de imagens com ritmo de leitura editorial. Risco: rolagem lenta demais para quem quer só a ficha.  
Gancho 06: nenhum recomendado.

### 6.5 Method (`features/method`)

| Item | Proposta |
|---|---|
| Propósito | Reduzir a percepção de risco mostrando um processo controlado |
| Mensagem principal | "Cada projeto segue um percurso claro, com decisões em momentos definidos." |
| Conteúdo | `[CONTEÚDO: etapas reais do processo do escritório, nome e descrição curta de cada uma]`. *Rascunho de estrutura, não aprovado* (fases usuais de projeto de arquitetura, a confirmar pelo escritório): conversa inicial e briefing; estudo preliminar; anteprojeto; projeto executivo; acompanhamento de obra |
| Apresentação | Lista ordenada, numerada, uma etapa por linha da grade, sem cards e sem ícones decorativos |
| Hierarquia | **H2**: título da seção (*rascunho de tom, não aprovado:* "Método"). **H3**: nome de cada etapa |
| Componentes | `Section` (`subtle`), `Container`, `Grid` |
| Chamada para ação | Opcional, ao fim: link para `#contato` (*rascunho de tom, não aprovado:* "Começar uma conversa") |
| Estados | Não se aplica |
| Gancho 05 | Progressão sequencial que torne a ordem das etapas perceptível. Risco: transformar a lista em linha do tempo animada que esconde etapas até o fim da rolagem |
| Gancho 06 | Possível, de baixa prioridade: um mesmo volume que evolui de estudo a edifício. Risco: distrair do texto; avaliar só se a Etapa 06 confirmar custo baixo (R-5) |

### 6.6 Studio (`features/studio`)

| Item | Proposta |
|---|---|
| Propósito | Humanizar e gerar confiança antes do contato |
| Mensagem principal | Quem é o escritório e quem conduz os projetos |
| Conteúdo | `[CONTEÚDO: texto institucional curto]`; `[CONTEÚDO: pessoas — nome, papel, retrato opcional]`; `[CONTEÚDO: imagem do estúdio ou da equipe, opcional]`; `[CONTEÚDO: reconhecimentos e publicações, somente se existirem]`. Sem números, prêmios ou depoimentos sem fonte |
| Hierarquia | **H2**: título da seção (*rascunho de tom, não aprovado:* "Estúdio"). **H3**: nome de cada pessoa, se houver lista de pessoas |
| Componentes | `Section`, `Container`, `Grid` |
| Chamada para ação | Nenhuma |
| Estados | Sem pessoas cadastradas: a seção mostra só o texto institucional |
| Gancho 05 | Discreto; retratos e texto aparecem sem espetáculo |
| Gancho 06 | Nenhum |

### 6.7 Contact (`features/contact`)

| Item | Proposta |
|---|---|
| Propósito | Converter interesse em conversa qualificada |
| Mensagem principal | Convite calmo para falar sobre um projeto, com expectativa clara de retorno |
| Conteúdo | Texto de abertura; formulário (seção 8); e-mail e WhatsApp `[CONTEÚDO]`; prazo de retorno `[CONTEÚDO]`; aviso de privacidade com link |
| Hierarquia | **H2**: título da seção (*rascunho de tom, não aprovado:* "Vamos conversar sobre o seu projeto"). Mensagens de status não usam heading, exceto a confirmação de sucesso (seção 8) |
| Componentes | `Section` (`subtle`), `Container`, `Grid`, `TextField`, `TextArea`, `Radio`, `Button` (`primary` para enviar), `Link` (`standalone` para e-mail e WhatsApp; `inline` para a política de privacidade) |
| Chamada para ação | Enviar o formulário (única `primary` da seção); alternativas: e-mail e WhatsApp |
| Estados | Padrão; com erros de validação; enviando; sucesso; falha de envio (seção 8) |
| Gancho 05 | Somente feedback de estado já previsto no Design System. Nenhuma animação narrativa no formulário |
| Gancho 06 | Nenhum |

## 7. Navegação

### 7.1 Cabeçalho (UX04-05)

- Presente em todas as páginas, persistente durante a rolagem e mínimo: marca à esquerda (link para `/`, nome acessível = nome do escritório) e, à direita, links **Projetos**, **Método**, **Estúdio**, **Contato**.
- Em páginas de projeto, os links levam às âncoras da página principal (`/#projetos` etc.).
- "Contato" pode adotar a aparência `secondary` de `Button` (único destaque do cabeçalho); continua sendo `Link`.
- Camada: `z.header` (design-tokens.md, seção 9). Como o cabeçalho aparece, some ou muda durante a rolagem é **Gancho 05**; em qualquer comportamento, nunca cobre o alvo de uma âncora nem o elemento com foco (WCAG 2.4.11).
- Landmark `banner` com `navigation` nomeada "Principal".

### 7.2 Menu em telas pequenas (UX04-06)

- Abaixo do ponto em que os quatro links não cabem com folga, eles são substituídos por um botão de texto **"Menu"** (`Button quiet`).
- O botão abre uma navegação em tela cheia sobre superfície opaca (`color.surface.canvas`), com os mesmos quatro links em tamanho editorial e o e-mail e WhatsApp abaixo. Camada `z.menu`; não precisa de cor de scrim porque a superfície é opaca.
- Regras de foco: ao abrir, o foco vai para o primeiro link; Tab circula só dentro do menu; `Esc` ou o botão **"Fechar"** (`Button quiet`, no mesmo lugar do "Menu") fecham; ao fechar, o foco volta ao botão "Menu"; ao escolher um link, o menu fecha e o foco vai para o heading da seção de destino. O conteúdo atrás fica inerte enquanto o menu está aberto. O botão expõe o estado aberto/fechado.
- Com rótulo de texto, `IconButton` não é necessário (seção 12).

### 7.3 Rodapé (UX04-07)

Landmark `contentinfo`, superfície `inverse` (UX04-11). Conteúdo:

- marca e `[CONTEÚDO: frase curta institucional, opcional]`;
- e-mail e WhatsApp `[CONTEÚDO]`;
- `[CONTEÚDO: cidade/endereço, somente se o escritório quiser divulgar]`;
- `[CONTEÚDO: redes sociais, somente as que o escritório mantém ativas]`;
- link "Política de privacidade";
- `[CONTEÚDO: razão social, CNPJ e registro profissional (CAU), se aplicáveis]`;
- navegação secundária repetindo as âncoras, nomeada "Rodapé".

### 7.4 Âncoras e SkipLink

- Âncoras: `#projetos`, `#metodo`, `#estudio`, `#contato`, sem acentos (estáveis em URL). O destino da âncora é a seção; o heading da seção fica visível abaixo do cabeçalho persistente.
- `SkipLink` "Pular para o conteúdo" como primeiro elemento focável de todas as páginas, levando a `#conteudo` (início de `main`). Visível ao receber foco, camada `z.system` (design-system.md, seção 5.4).

### 7.5 Caminho por teclado (página principal)

1. `SkipLink` → 2. marca → 3. Projetos, Método, Estúdio, Contato (ou "Menu" em telas pequenas) → 4. link "Ver projetos" do Hero, se houver → 5. links de cada projeto, na ordem visual → 6. link do Method para contato, se houver → 7. campos do formulário na ordem visual, `Radio` por grupo (setas dentro do grupo) → 8. Enviar → 9. e-mail e WhatsApp → 10. link da política de privacidade → 11. links do rodapé.

Nenhum elemento recebe foco sem ser interativo; a ordem segue a ordem visual (design-system.md, seção 7.1).

> **Nota de remissão (2026-12-10, G6):** esta ordem foi complementada na Etapa 06 sem reescrever a lista acima. Entre os itens 5 e 6 entra o controle "Parar animação" / "Retomar animação", só enquanto a cena do Method for elegível (UXA-01, ajustado por UXA-01.1). No Method, a ordem é H2 → lista → controle → área da cena (fora do foco) → link opcional para contato. O controle fica no topo da coluna da cena (decisão do A-3, 3D06-08.1) e o link fica numa linha própria abaixo das duas colunas (decisão do A-4, 3D06-08.1). Fonte: `claude/governance/APPROVED_DECISIONS.md` e `docs/deliverables/stage-06-3d-architecture/3d-architecture.md` §9.2.5.

### 7.6 Telas pequenas

Todas as seções empilham em uma coluna, na mesma ordem; nenhum conteúdo essencial é removido (design-system.md, seção 9). Imagens de projeto ocupam a largura do `Container`. Botões e links do formulário podem ocupar a largura total.

## 8. Fluxo de conversão

### 8.1 Caminhos até o contato

| Origem | Caminho |
|---|---|
| Qualquer página | "Contato" no cabeçalho ou no menu → `/#contato` |
| Página principal, depois de Method | Link opcional ao fim do Method |
| Página de projeto | Chamada para contato no bloco de continuação → `/#contato` |
| Rodapé | E-mail e WhatsApp diretos |

Ao chegar por âncora, o foco vai para o heading da seção Contact.

### 8.2 Campos (UX04-08)

| Campo | Controle | Obrigatório | Motivo | Observações |
|---|---|---|---|---|
| Nome | `TextField` | Sim | Tratamento pessoal na resposta | `autocomplete` de nome |
| E-mail | `TextField` | Sim | Canal de resposta | `autocomplete` de e-mail; validação de formato |
| Tipo de projeto | `Radio` (grupo) | Sim | Principal critério de qualificação e de encaminhamento | Opções `[CONTEÚDO: tipologias atendidas]`. *Rascunho, não aprovado:* Residencial; Corporativo; Incorporação ou empreendimento; Outro |
| Localização do projeto | `TextField` | Sim | Define viabilidade de atendimento | Cidade e estado, texto livre |
| Prazo previsto | `Radio` (grupo) | Não | Ajuda a priorizar, sem barrar quem ainda não sabe | Faixas `[CONTEÚDO]`. *Rascunho, não aprovado:* Nos próximos 6 meses; Entre 6 e 12 meses; Depois de 12 meses; Ainda não sei |
| Faixa de investimento | `Radio` (grupo) | Não | Qualifica sem constranger; opcional para não soar agressivo ao público premium | Faixas `[CONTEÚDO: faixas definidas pelo escritório]`. Texto de ajuda explicando por que a informação ajuda |
| Mensagem | `TextArea` | Não | Contexto livre (terreno, programa, referências) | Ajuda com sugestão curta do que contar |

Indicação de obrigatoriedade em texto em cada rótulo (design-system.md, seção 7.4). Grupos de `Radio` agrupados e nomeados pela pergunta. Nenhuma opção pré-selecionada nos grupos opcionais.

### 8.3 Validação e mensagens

- Validação no envio, não a cada tecla (design-system.md, seção 7.4).
- Um erro: foco no campo inválido. Mais de um: resumo de erros no topo do formulário, com links para cada campo, e foco no resumo.
- Mensagens dizem como corrigir. *Rascunho de tom, não aprovado:* "Informe um e-mail no formato nome@exemplo.com." / "Escolha o tipo de projeto."
- Dados preenchidos nunca são perdidos em caso de erro ou falha.

### 8.4 Consentimento e privacidade (resposta e)

- Texto curto junto ao botão Enviar, com link para `/privacidade`. *Rascunho de tom, não aprovado:* "Usamos estes dados apenas para responder ao seu contato. Saiba mais na nossa política de privacidade."
- Sem checkbox. A base legal e o texto da política são `[CONTEÚDO: política de privacidade revisada pelo escritório ou por assessoria jurídica]`. Esta proposta é de UX, não parecer jurídico.

### 8.5 Envio e depois

| Estado | Comportamento |
|---|---|
| Enviando | `Button` em estado de carregamento: mantém o rótulo, impede envio duplicado e anuncia o andamento |
| Sucesso | O formulário é substituído por uma confirmação com heading curto, que recebe o foco e é anunciada. Conteúdo: agradecimento, `[CONTEÚDO: prazo de retorno]` e e-mail/WhatsApp para urgências. *Rascunho de tom, não aprovado:* "Recebemos sua mensagem. Retornaremos em até [CONTEÚDO: prazo]." |
| Falha | Mensagem de status em `color.status.danger` com texto, dados preservados, opção de tentar de novo e alternativas (e-mail e WhatsApp) |

Requisitos para a Etapa 07 (backend fora desta etapa): proteção contra envio automatizado **sem desafio visual** ao visitante; notificação ao escritório com todos os campos; e-mail de confirmação ao visitante (UX04-10); nenhum dado do formulário usado para outra finalidade sem nova base legal.

### 8.6 Sem motion e por teclado

Todo o fluxo funciona sem animação e somente por teclado: campos nativos, foco visível, ordem visual, mensagens anunciadas por região de status.

## 9. Modelo de conteúdo

Estrutura somente; formato e fonte técnica são da Etapa 07. Preparação para outro idioma (resposta b): todo campo marcado **(texto)** é traduzível e fica separado dos campos estruturais (datas, números, slugs, imagens).

### 9.1 Escritório (único)

| Campo | Obrigatório | Origem |
|---|---|---|
| Nome (texto) | Sim | Studio Arch (IM07-59) |
| Descritor de atividade (texto) | Sim | `[CONTEÚDO]` |
| Frase de posicionamento (texto) | Sim | `[CONTEÚDO]` |
| Logotipo / marca | Sim | `[CONTEÚDO]` — *resolvido pela IM07-60 (2026-12-16): sistema da marca, `design-system.md` §17.1* |
| E-mail de contato | Sim | `[CONTEÚDO]` |
| WhatsApp | Sim | `[CONTEÚDO]` |
| Cidade / endereço | Não | `[CONTEÚDO]` |
| Redes sociais | Não | `[CONTEÚDO]` |
| Razão social, CNPJ, registro CAU | Não (exibir se aplicável) | `[CONTEÚDO]` |
| Descrição para buscadores (texto) | Sim | `[CONTEÚDO]` |
| Imagem de compartilhamento | Sim | Derivada de imagem de projeto `[CONTEÚDO]` |

### 9.2 Hero e Manifesto

| Tipo | Campos | Obrigatórios |
|---|---|---|
| Hero | imagem principal (com texto alternativo e crédito); link opcional | Imagem e texto alternativo. Nome e frase vêm do Escritório |
| Manifesto | título (texto); corpo (texto) | Ambos |

### 9.3 Projeto (muitos)

| Campo | Obrigatório | Observação |
|---|---|---|
| Slug | Sim | Estável; forma a URL |
| Título (texto) | Sim | H1 da página |
| Local: cidade e estado | Sim | Pode ser genérico por discrição (ex.: só estado) |
| Ano | Sim | De conclusão ou de projeto; indicar qual |
| Status | Sim | Concluído / em andamento |
| Tipologia | Sim | Uma das tipologias do Escritório |
| Área | Não | Em m² |
| Resumo (texto) | Sim | Para lista e descrição em buscadores |
| Descrição (texto) | Sim | Texto do projeto |
| Imagem de capa | Sim | Com texto alternativo (texto) |
| Imagens | Sim, ao menos `[CONTEÚDO: mínimo a definir, recomendado 6]` | Cada uma: arquivo, texto alternativo (texto), legenda opcional (texto), indicação de decorativa |
| Crédito de fotografia | Sim, se exigido pela licença | `[CONTEÚDO]` |
| Colaboradores | Não | Nome e papel |
| Ordem na seleção | Sim | Define a sequência na página principal e o "próximo projeto" |
| Publicado | Sim | Projetos não publicados não aparecem nem são indexados |

> **Nota de revisão de 2026-12-17 (IM07-61, IM07-65 e IM07-79).** Studio Arch é o nome definitivo da marca de um escritório fictício. A ficha pode identificar o projeto como conceitual. A apresentação deve tornar essa natureza clara e acessível, sem atribuir ao escritório obras construídas, clientes ou reconhecimentos inexistentes. No 07.3b permanecem os dois projetos e slugs provisórios. Os nomes, conceitos e slugs dos quatro projetos do 07.4 ainda dependem de definição e aprovação.

### 9.4 Método, Estúdio, Contato e páginas

| Tipo | Campos | Obrigatórios |
|---|---|---|
| Etapa do método (lista ordenada) | ordem; nome (texto); descrição (texto) | Todos |
| Estúdio | texto institucional (texto); imagem opcional; pessoas; reconhecimentos | Texto institucional |
| Pessoa | nome; papel (texto); retrato com texto alternativo; bio curta (texto) | Nome e papel |
| Reconhecimento | título (texto); fonte; ano | Todos, se existir |
| Contato (textos) | abertura (texto); opções de tipo de projeto, prazo e faixa de investimento (texto); ajudas e mensagens de erro (texto); aviso de privacidade (texto); confirmação e falha (texto); prazo de retorno | Todos |
| Política de privacidade | título; corpo; data de atualização | Todos |
| Página 404 e de erro | título (texto); mensagem (texto) | Todos |
| Metadados por página | título; descrição; imagem de compartilhamento | Título e descrição |

## 10. Requisitos de conteúdo

Prioridade: **P1** bloqueia a implementação com conteúdo real (Etapa 07) ou a publicação; **P2** necessário antes do lançamento; **P3** opcional.

| # | Requisito | Prioridade | Usado em |
|---|---|---|---|
| C-01a | Nome do escritório: "Studio Arch". *Resolvido pela IM07-59 (2026-12-16)* | P1 | Hero (H1), cabeçalho, títulos de página, dados estruturados |
| C-01b | `[CONTEÚDO: descritor de atividade]` | P1 | Hero (H1), títulos de página |
| C-02 | `[CONTEÚDO: frase de posicionamento]` | P1 | Hero |
| C-03 | `[CONTEÚDO: logotipo / marca]`. *Resolvido pela IM07-60 (2026-12-16)* | P1 | Cabeçalho, rodapé, compartilhamento |
| C-04 | `[CONTEÚDO: projetos selecionados — 4 a 8, com dados da ficha]` | P1 | Projects, páginas de projeto |
| C-05 | `[CONTEÚDO: fotografias de cada projeto, com direito de uso e crédito]` | P1 | Projects, páginas de projeto, Hero |
| C-06 | `[CONTEÚDO: texto de cada projeto, 100 a 400 palavras]` | P1 | Páginas de projeto |
| C-07 | `[CONTEÚDO: tipologias atendidas]` | P1 | Formulário (tipo de projeto), ficha, jornada secundária |
| C-08 | `[CONTEÚDO: e-mail e WhatsApp de contato]` | P1 | Contact, menu, rodapé |
| C-09 | `[CONTEÚDO: política de privacidade revisada]` | P1 | `/privacidade`, aviso do formulário |
| C-10 | `[CONTEÚDO: texto do manifesto, 40 a 120 palavras]` | P2 | Manifesto |
| C-11 | `[CONTEÚDO: etapas reais do processo]` | P2 | Method |
| C-12 | `[CONTEÚDO: texto institucional do estúdio]` | P2 | Studio |
| C-13 | `[CONTEÚDO: faixas de prazo e de investimento]` | P2 | Formulário |
| C-14 | `[CONTEÚDO: prazo de retorno ao contato]` | P2 | Contact, confirmação |
| C-15 | `[CONTEÚDO: descrição para buscadores e imagem de compartilhamento]` | P2 | Metadados |
| C-16 | `[CONTEÚDO: imagem principal do Hero]` | P2 (pode vir de C-05) | Hero |
| C-17 | `[CONTEÚDO: pessoas — nome, papel, retrato]` | P3 | Studio |
| C-18 | `[CONTEÚDO: reconhecimentos e publicações, se existirem]` | P3 | Studio |
| C-19 | `[CONTEÚDO: cidade/endereço, redes sociais, razão social, CNPJ, CAU]` | P3 | Rodapé, dados estruturados |
| C-20 | `[CONTEÚDO: número mínimo de imagens por projeto, recomendado 6]` | P2 | Modelo de projeto (seção 9.3), páginas de projeto |
| C-21 | `[CONTEÚDO: imagem do estúdio ou da equipe, opcional]` | P3 | Studio |
| C-22 | `[CONTEÚDO: frase curta institucional do rodapé, opcional]` | P3 | Rodapé |

> **Nota de revisão (2026-12-16, IM07-59):** o C-01 aprovado no G4 juntava o nome do escritório e o descritor de atividade. O proprietário decidiu o nome ("Studio Arch"), e o requisito foi dividido para que cada parte tenha estado próprio: C-01a (nome) está resolvido; C-01b (descritor de atividade) continua P1 pendente. A faixa "C-01 a C-22" usada em outros documentos continua valendo e inclui os dois. O C-03 (logotipo/marca) continua aberto. Fonte: `claude/governance/APPROVED_DECISIONS.md`.

> **Nota de revisão (2026-12-16, IM07-60):** o C-03 está resolvido. O usuário aprovou o sistema da marca (símbolo "planta áurea"; versões principal, secundária e símbolo, para fundo claro e escuro), documentado em `design-system.md` §17.1, com os arquivos em `public/brand/`. A marca é usada no cabeçalho (principal), no rodapé (secundária inversa) e no favicon (símbolo). A imagem de compartilhamento continua no C-15. As notas e o texto aprovados acima não foram reescritos; só ganharam a marcação de resolvido. Fonte: `claude/governance/APPROVED_DECISIONS.md`.

> **Nota de revisão de 2026-12-17 (IM07-63 a IM07-68, IM07-79 a IM07-82).** Para o C-05, admitem-se fotografias autorizadas, renders e visualizações, inclusive com IA, com origem e condições de uso registradas e aprovação do proprietário. O C-20 exige no mínimo quatro imagens distintas por projeto, incluindo a capa, com objetivo editorial de seis. A ordem da galeria conduz a narrativa. Áreas pendentes preservam a proporção, exibem marcador e ficam fora da contagem.
>
> O Hero (C-16) usará uma imagem aprovada de projeto, de preferência o mesmo arquivo, com descrição e crédito contextuais. A imagem do Studio (C-21) é opcional, sem retratos individuais inicialmente. A seleção dos arquivos e a imagem de compartilhamento (C-15) seguem pendentes.
>
> Conteúdo conceitual expressamente aprovado pode ser definitivo. Imagens obrigatórias pendentes, outros conteúdos provisórios ou URL provisória mantêm o `noindex`. A identificação conceitual também vale para as imagens autorizadas no `CreativeWork`. A revisão da entidade institucional da IM07-57 continua pendente.

## 11. SEO e acessibilidade em nível de UX

### 11.1 Headings

| Página | Estrutura |
|---|---|
| Principal | H1 (Hero) → H2 Manifesto → H2 Projetos → H3 cada projeto → H2 Método → H3 cada etapa → H2 Estúdio → H3 cada pessoa → H2 Contato |
| Projeto | H1 título → H2 Ficha técnica → H2 Sobre o projeto → H2 Próximo projeto |
| Privacidade | H1 título → H2 por tópico da política |
| 404 / erro | H1 mensagem |

Um único H1 por página; nenhum salto de nível. O nível do heading é semântico e independe do tamanho visual (design-system.md, seção 5.1).

### 11.2 Landmarks

`banner` (cabeçalho, com `navigation` "Principal") → `main` (`#conteudo`, com as seções como regiões nomeadas pelo heading) → `contentinfo` (rodapé, com `navigation` "Rodapé"). O menu de telas pequenas é a mesma navegação "Principal".

### 11.3 Título e descrição por página

| Página | Título (padrão) | Descrição |
|---|---|---|
| Principal | `[nome] — [descritor de atividade]` | C-15 |
| Projeto | `[título do projeto] — [nome]` | Resumo do projeto |
| Privacidade | `Política de privacidade — [nome]` | Texto fixo curto |
| 404 | `Página não encontrada — [nome]` | Não indexada |

Toda página indexável tem URL canônica, imagem de compartilhamento e entrada no sitemap (ADR-009; implementação na Etapa 07; domínio pendente, R-3).

### 11.4 Dados estruturados (ADR-009) — UX04-14

| Página | Entidade | Campos de UX necessários |
|---|---|---|
| Principal | Organização do escritório (tipo mais específico do vocabulário schema.org confirmado na Etapa 07) e site | Nome, logotipo, contatos, cidade (se divulgada), redes |
| Projeto | Obra criativa (projeto) e trilha de navegação (Início → Projetos → projeto) | Título, resumo, imagens, ano, local, autoria = escritório |

### 11.5 Texto alternativo

- Descreve o que a imagem mostra do projeto (espaço, material, luz), não "imagem de" (design-system.md, seção 8).
- Imagens puramente decorativas têm texto alternativo vazio.
- O texto alternativo é campo obrigatório do modelo de conteúdo (seção 9).
- A imagem dentro do link de um projeto não repete o título como texto alternativo (o nome do link já vem do título).

### 11.6 Ordem de foco

Seção 7.5. Âncoras e menu levam o foco ao heading do destino; o foco nunca fica escondido sob o cabeçalho persistente.

## 12. Pendências herdadas (decisão UX04-13, 2026-11-30)

| Item | Decisão | Motivo |
|---|---|---|
| `SkipLink` | **Confirmado** | Há cabeçalho com navegação (seção 7.1); obrigatório pelo design-system.md, seção 4.1 |
| `Radio` | **Confirmado** (feature-local, `contact`) | Tipo de projeto, prazo e faixa de investimento são escolhas únicas entre opções relacionadas |
| `Checkbox` | **Retirado** | Resposta e: aviso sem checkbox; nenhum outro campo de escolha independente |
| `IconButton` | **Retirado** | Menu usa rótulo de texto ("Menu"/"Fechar"); não há lightbox (página de projeto, UX04-04); ícones de e-mail/WhatsApp, se houver, são decorativos dentro de `Link` com texto |
| TC-03 (scrim) | **Não criado** (retirado) | Nenhum texto sobre fotografia (UX04-12); menu em superfície opaca. Volta a ser avaliado só se a Etapa 05 ou 06 propuser texto sobre imagem, com nova proposta TC |

A atualização da classificação desses itens em `design-system.md` é feita no registro do gate desta etapa. Itens do design-system.md, seção 14, também resolvidos por estas decisões: cabeçalho (7.1), rodapé (7.3), menu (7.2), lightbox (não existe, UX04-04), conteúdo do formulário (8.2). Composições compartilhadas: nenhuma nova é proposta; cabeçalho e rodapé são compostos na raiz de composição (architecture-base.md, seção 5.4) e sua localização no código é decisão da Etapa 07.

## 13. Propostas e decisões do usuário

Nenhum componente novo (DS04-NN) nem token novo (TC-NN) é proposto.

Decididas pelo usuário em entrevista em quatro blocos, iniciada em 2026-11-29 e confirmada em 2026-11-30: todas pela recomendação, nenhuma alternativa escolhida, nenhuma proposta recusada. Registro em `claude/governance/APPROVED_DECISIONS.md`. Não constituem o aceite do gate.

| ID | Proposta | Recomendação | Alternativa | Decisão do usuário (2026-11-30) |
|---|---|---|---|---|
| UX04-01 | Ordem das seções | Ordem do roadmap: Hero → Manifesto → Projects → Method → Studio → Contact (seção 5) | Projects antes do Manifesto | **Recomendação** |
| UX04-02 | Sitemap e rotas | `/`, `/projetos/<slug>`, `/privacidade`, 404 e página de erro; âncoras `#projetos`, `#metodo`, `#estudio`, `#contato`; sem página-índice de projetos (seção 4) | Acrescentar índice `/projetos` desde a v1 | **Recomendação** |
| UX04-03 | Projetos na página principal | Todos os publicados, curadoria de 4 a 8, sequência editorial sem cards, carrossel ou filtros (seção 6.3) | Destaque de 3 projetos + índice `/projetos` (exige alternativa de UX04-02) | **Recomendação** |
| UX04-04 | Página de projeto | Abertura, ficha, texto, sequência de imagens, próximo projeto e chamada para contato; sem lightbox (seção 6.4) | Com lightbox (confirmaria `IconButton` e exigiria regras de diálogo) | **Recomendação** |
| UX04-05 | Cabeçalho | Persistente e mínimo: marca + Projetos, Método, Estúdio, Contato (seção 7.1) | Cabeçalho só no topo da página, sem persistência | **Recomendação** |
| UX04-06 | Menu em telas pequenas | Botão de texto "Menu"/"Fechar" (`Button quiet`), navegação em tela cheia opaca (seção 7.2) | Botão só com ícone (confirmaria `IconButton`) | **Recomendação** |
| UX04-07 | Rodapé | Conteúdo da seção 7.3, superfície `inverse` | Rodapé em `canvas`, só com contatos e privacidade | **Recomendação** |
| UX04-08 | Campos do formulário | Nome, e-mail, tipo de projeto e localização obrigatórios; prazo, faixa de investimento e mensagem opcionais (seção 8.2) | Localização opcional; ou mensagem obrigatória | **Recomendação** |
| UX04-09 | H1 da página principal | Nome do escritório com descritor de atividade; frase de posicionamento como parágrafo | H1 = frase de posicionamento, nome do escritório como marca no cabeçalho | **Recomendação** |
| UX04-10 | Pós-envio | Confirmação na página com foco e prazo de retorno + e-mail de confirmação ao visitante (requisito para a 07) | Somente confirmação na página | **Recomendação** |
| UX04-11 | Superfícies por seção | Hero `canvas`; Manifesto `inverse`; Projects `canvas`; Method `subtle`; Studio `canvas`; Contact `subtle`; rodapé `inverse` | Todas em `canvas`, separação só por espaço | **Recomendação** |
| UX04-12 | Texto e fotografia | Nenhum texto sobre fotografia em nenhuma página (seção 6) | Hero com texto sobre fotografia (exige TC-03) | **Recomendação** |
| UX04-13 | Pendências herdadas | `SkipLink` e `Radio` confirmados; `Checkbox` e `IconButton` retirados; TC-03 não criado (seção 12) | Manter `IconButton` condicional até a Etapa 05 | **Recomendação** |
| UX04-14 | Dados estruturados | Organização e site na principal; obra criativa e trilha nas páginas de projeto (seção 11.4) | Somente organização na principal | **Recomendação** |
| UX04-15 | Indicadores para a Etapa 10 | Sem meta numérica; medir envios do formulário, proporção de envios com campos opcionais preenchidos, cliques em e-mail e WhatsApp e acessos a páginas de projeto | Não definir indicadores até a Etapa 10 | **Recomendação** |

## 14. Ganchos para as Etapas 05 e 06

Intenções narrativas, sem técnica. Todas sujeitas a: conteúdo legível e navegável sem motion e sem 3D; reduced motion respeitado; sem rolagem sequestrada (contexto mestre, seções 06 e 09; ADR-011).

| Momento | Etapa | Intenção | Risco de distrair |
|---|---|---|---|
| Hero — chegada | 05 | Entrada lenta que conduza o olhar do nome para a obra | Atrasar o H1 ou a imagem principal; primeira impressão de "efeito" em vez de arquitetura |
| Hero — presença espacial | 06 | Sugerir volume, luz e material, antecipando a linguagem do escritório | Competir com a fotografia real; custo de carregamento na primeira tela (R-5) |
| Manifesto | 05 | Ritmo de leitura controlado, como pausa | Texto fragmentado; leitura presa à rolagem |
| Projects — entrada das imagens | 05 | Revelar escala e proporção | Lentidão para varrer a lista (jornada secundária) |
| Projects → página de projeto | 05 | Continuidade visual entre a imagem na lista e a abertura do projeto | Transição longa demais; desorientação ao voltar |
| Página de projeto — sequência | 05 | Ritmo editorial entre imagens | Rolagem lenta para quem busca a ficha |
| Method | 05 (06 opcional) | Tornar a ordem das etapas perceptível; eventual volume que evolui de estudo a edifício | Linha do tempo que esconde etapas; 3D que desvia do texto |
| Cabeçalho persistente | 05 | Discrição durante a leitura, presença quando necessário | Cabeçalho que some quando o usuário precisa dele |
| Studio e Contact | — | Nenhum motion narrativo; só feedback de estado | — |

## 15. Critérios de aceite (verificáveis por leitura)

Marcação conferida na revisão de coerência de 2026-11-30 (seção 15.1).

- [x] Nenhum fato sobre o escritório afirmado sem marcador `[CONTEÚDO: …]`; todo marcador aparece na seção 10. *Após a correção O-2.*
- [x] Todo texto de marca está marcado como rascunho de tom, não aprovado.
- [x] Todo componente citado existe no inventário de design-system.md, seção 4, ou tem proposta aprovada.
- [x] Nenhuma tecnologia, biblioteca, timeline, duração, gatilho, cena, câmera, material, código ou valor de token novo.
- [x] Um único H1 por página e headings sem saltos (seção 11.1). *Com a observação O-1 da seção 15.1.*
- [x] Cada seção da página principal serve a pelo menos um objetivo de negócio (seções 2 e 6).
- [x] O fluxo de conversão funciona por teclado e sem motion (seções 7.5 e 8.6).
- [x] Nenhum padrão proibido pelo contexto mestre, seção 09 (carrossel genérico, cards desnecessários, scroll confuso, navegação complexa).
- [x] `IconButton`, `SkipLink`, `Checkbox`, `Radio` e TC-03 resolvidos ou adiados com etapa de destino (seção 12).
- [x] UX04-01 a UX04-15 decididos pelo usuário (seção 13). *Em 2026-11-30.*
- [x] Revisão de coerência registrada (seção 15.1).
- [x] O usuário aprova a narrativa no gate da Etapa 04. *ACEITO em 2026-11-30 (seção 18).*

### 15.1 Revisão de coerência (2026-11-30)

**Revisor:** Technical Review Agent (`docs/agents/07-technical-review-agent.md`), coordenado pelo Project Orchestrator. **Objeto:** este documento na versão 0.2. **Resultado:** conforme, com duas observações que não bloqueiam o gate (O-1 aberta para a Etapa 07; O-2 corrigida nesta versão). A revisão não é o aceite do gate.

| Verificação | Resultado | Evidência |
|---|---|---|
| Nenhum fato sobre o escritório inventado; conteúdo ausente marcado | Conforme, após O-2 | Nome, textos, projetos, contatos, etapas do método, pessoas e dados legais aparecem só como `[CONTEÚDO: …]` (C-01 a C-22, seção 10). A faixa de investimento da persona principal (seção 3.1) vem do contexto mestre, seção 05. "Arch Studio" é declarado nome de trabalho (seção 1). Exemplos de texto e a estrutura de etapas do Method estão marcados como rascunho não aprovado |
| Todo componente citado existe no inventário aprovado | Conforme | Citados: `Section`, `Container`, `Grid`, `Link`, `Button`, `SkipLink`, `TextField`, `TextArea`, `Radio` (design-system.md, seção 4). `Checkbox` e `IconButton` aparecem só como retirados (seção 12). Nenhum DS04-NN |
| Nenhuma decisão de técnica, animação, 3D, código ou valor de token | Conforme | Tokens citados por nome existem em `design-tokens.md` 1.1 (`z.header`, `z.menu`, `z.system`, `color.status.danger`, `color.surface.canvas`, `layout.content-max`, `layout.reading-max`). Ganchos 05/06 só como intenção (seção 14). Requisitos da Etapa 07 (proteção sem desafio visual, e-mail de confirmação, `autocomplete`, vocabulário schema.org pelo ADR-009) são requisitos de comportamento, sem escolha de tecnologia. Nenhum TC-NN |
| Um único H1 por página e headings sem saltos | Conforme, com O-1 | Seção 11.1: um H1 por página; principal H1 → H2 → H3; projeto H1 → H2 |
| Cada seção serve a pelo menos um objetivo de negócio | Conforme | Tabela da seção 2 ligada às seções 6.1 a 6.7 |
| Conversão por teclado e sem motion | Conforme | Seções 7.5 e 8.6: caminho de foco completo, campos nativos, validação no envio, mensagens anunciadas; Contact sem motion narrativo (seção 14) |
| Nenhum padrão proibido (contexto mestre, seção 09) | Conforme | Sem carrossel, filtros ou cards (UX04-03); sem lightbox (UX04-04); navegação de quatro links (UX04-05); sem rolagem sequestrada (seção 14) |
| Pendências herdadas resolvidas ou adiadas com destino | Conforme | Seção 12 (UX04-13): `SkipLink` e `Radio` confirmados; `Checkbox` e `IconButton` retirados; TC-03 não criado, reavaliável só por nova proposta TC nas Etapas 05 ou 06 |
| Coerência entre decisões | Conforme | UX04-04 (sem lightbox) e UX04-06 (menu com texto) sustentam a retirada do `IconButton`; UX04-12 sustenta o TC-03 não criado; UX04-02 e UX04-03 consistentes (sem índice `/projetos`) |

**Observação O-1 (não bloqueia):** a seção 8.5 diz que a confirmação de sucesso tem "heading curto", sem nível. Como substitui o formulário dentro da seção Contact (H2), a regra da seção 11.1 (sem saltos) a coloca em H3. Fica registrada para a Etapa 07; não altera nenhuma decisão.

**Observação O-2 (corrigida na versão 0.2):** três marcadores do corpo do documento não estavam na lista da seção 10: mínimo de imagens por projeto (seção 9.3), imagem do estúdio (seção 6.6) e frase institucional do rodapé (seção 7.3). Foram acrescentados como C-20 a C-22. A prioridade P2/P3 é proposta do revisor, alinhada ao caráter opcional ou não bloqueante de cada item, e pode ser ajustada pelo usuário.

## 16. Pontos para o aprovador

Respondidos pelo usuário em 2026-11-30: em todos, a recomendação (seção 13). Mantidos como registro das perguntas feitas.

1. Ordem das seções: mantém a do roadmap ou coloca Projects antes do Manifesto? (UX04-01)
2. Sem página-índice de projetos e sem lightbox na v1? (UX04-02, UX04-03, UX04-04)
3. Cabeçalho persistente e menu com rótulo de texto em telas pequenas? (UX04-05, UX04-06)
4. Rodapé com superfície escura e a lista de conteúdo proposta? (UX04-07)
5. Localização obrigatória e faixa de investimento opcional no formulário? (UX04-08)
6. H1 com o nome do escritório ou com a frase de posicionamento? (UX04-09)
7. E-mail de confirmação ao visitante como requisito para a Etapa 07? (UX04-10)
8. Superfícies por seção, com Manifesto escuro? (UX04-11)
9. Nenhum texto sobre fotografia, o que dispensa TC-03? (UX04-12)
10. `SkipLink` e `Radio` confirmados; `Checkbox` e `IconButton` retirados? (UX04-13)
11. Dados estruturados de organização, projeto e trilha? (UX04-14)
12. Indicadores propostos para a Etapa 10, sem meta numérica? (UX04-15)

## 17. Histórico do documento

| Versão | Data | Alterações |
|---|---|---|
| 0.1 | 2026-11-14 | Proposta inicial a partir das respostas de briefing do usuário: personas e jornadas, sitemap, arco narrativo, estratégia das seis seções e da página de projeto, navegação, fluxo de conversão, modelo e requisitos de conteúdo, SEO e acessibilidade, pendências herdadas, propostas UX04-01 a UX04-15, ganchos para as Etapas 05 e 06, critérios de aceite. |
| 0.2 | 2026-11-30 | Decisões UX04-01 a UX04-15 do usuário aplicadas, todas pela recomendação (nenhum conteúdo de proposta removido): status, nota de escopo, seções 4, 5, 6.4 e 12 passam de "proposta" a "decisão"; coluna de decisão na seção 13; critérios da seção 15 conferidos; revisão de coerência registrada (seção 15.1, observações O-1 e O-2); requisitos C-20 a C-22 acrescentados à seção 10 (O-2); seção 16 marcada como respondida. |
| 1.0 | 2026-11-30 | Gate "narrativa aprovada" aceito pelo usuário (G4). Conteúdo da versão 0.2 aprovado sem ajustes; registro na seção 18. |
| 1.1 | 2026-12-10 | Nota de remissão na seção 7.5 para UXA-01 e UXA-01.1 e para as decisões do A-3 e do A-4 (3D06-08.1), registrada com o aceite G6. Texto aprovado no G4 sem alteração. |
| 1.2 | 2026-12-16 | Por decisão do proprietário (IM07-59), esta versão altera o texto aprovado no G4 nas seções 1, 9.1 e 10: "Studio Arch" passa a ser o nome do escritório, deixando de ser nome de trabalho do projeto ("Arch Studio"); a origem do campo Nome em 9.1 passa a ser a IM07-59; o C-01 é dividido em C-01a (nome, resolvido) e C-01b (descritor de atividade, pendente), com nota de revisão. A tabela de conformidade da seção 15.1 (registro do G4) foi mantida como registro. C-03 e a linha "Logotipo / marca" da seção 9.1 sem alteração. |
| 1.3 | 2026-12-16 | Por acréscimo (IM07-60), C-03 marcado como resolvido na seção 10 e na linha "Logotipo / marca" da seção 9.1, com nova nota de revisão na seção 10. O texto aprovado das linhas e as notas anteriores foram mantidos; a imagem de compartilhamento continua no C-15. |
| 1.4 | 2026-12-17 | Notas nas seções 9.3 e 10 sobre o portfólio conceitual, os dois projetos provisórios do 07.3b, os quatro do 07.4, as imagens e o mínimo do C-20. Preservado o registro G4. |

## 18. Registro do aceite do gate

**Estado: ACEITO em 2026-11-30.** A Etapa 04 está concluída e a Etapa 05 está liberada.

| Campo | Valor |
|---|---|
| Aprovador | Usuário, proprietário do projeto |
| Data | 2026-11-30 |
| Resposta do usuário | "ACEITO" |
| Resultado | ACEITO, sem ressalvas nem ajustes solicitados |
| Escopo | Versão 0.2 promovida a 1.0: jornada, storytelling, arquitetura de informação e estrutura de seções (seções 3 a 12); decisões UX04-01 a UX04-15; revisão de coerência da seção 15.1 |
| Riscos aceitos com o gate | Os oito riscos do dossiê apresentado em 2026-11-30: jornadas não validadas com usuários; conteúdo real inexistente (C-01 a C-22 abertos); estrutura do Method não confirmada; privacidade sem parecer jurídico; ganchos 05/06 com risco de distrair (R-5 aberta); domínio indefinido (R-3); ausência de meta numérica; revisão feita pelo mesmo assistente que redigiu o entregável |
| Segue para outras etapas | Etapa 05: ganchos da seção 14 e ressalva R-4. Etapa 07: observação O-1, requisitos de backend do formulário (seção 8.5), rotas, metadados e dados estruturados. Etapa 10: indicadores de UX04-15. Conteúdo: requisitos C-01 a C-22 (P1 bloqueia implementação com conteúdo real e publicação) |
| Limite | A aprovação especifica a arquitetura de UX; não autoriza textos de marca (rascunhos de tom continuam não aprovados), motion, 3D, componentes React nem CSS |
