# Studio Arch — Briefing do incremento 07.4

## Fase 1A — Rodada 01 · Posicionamento e personalidade

Respostas do proprietário em 17/12/2026. As escolhas orientam a redação consolidada na Rodada 09.

### Dois públicos para a mesma identidade verbal

- **Cliente fictício.** Quem imagina a própria casa deve entender como o lugar e os hábitos de quem mora orientam as escolhas de projeto.
- **Recrutador.** Quem avalia o portfólio profissional deve reconhecer que o Studio Arch é um projeto conceitual de desenvolvimento front-end e que o escritório é fictício.

### Escolhas da rodada

| Pergunta | Escolha | Diretriz |
|---|---|---|
| 01 · Identidade arquitetônica | **D · única recomendação** | Modernismo brasileiro com sensibilidade minimalista. A e B servem apenas como bases internas. O site não citará as referências nem reproduzirá obras reconhecíveis. |
| 02 · Personalidade | **C, com momentos de B** | Voz editorial, humana e precisa, com passagens poéticas pontuais. Afirmar princípios e explicar o método. Nunca alegar histórico profissional, clientes ou obras executadas. |
| 03 · Alto padrão | **C** | Comunicação predominantemente implícita nas páginas. O SEO deve identificar claramente o caráter conceitual do projeto. |
| 04 · Abrangência | **C** | Brasil contemporâneo. Conferir a coerência entre o contexto de cada projeto e as imagens na curadoria do acervo. |
| 05 · Filosofia | **D** | A arquitetura nasce da relação entre o lugar e a vida de quem o habita. |

### Síntese estratégica revisada

O Studio Arch explora a arquitetura residencial brasileira contemporânea a partir do lugar e da vida cotidiana. O percurso do sol orienta a posição das aberturas. Os hábitos de quem mora ajudam a definir onde reunir a família, onde buscar silêncio e como ligar a casa ao jardim.

### Conferência do acervo

Na revisão de 17/12/2026, a versão `dc21d44` continha reservas proporcionais para as capas e galerias dos dois projetos provisórios em `src/content/projects.ts`. Em `public/` havia apenas os SVGs da marca. A conferência visual foi concluída posteriormente na [Rodada 20 da Fase 1C](direcao-de-arte-07.4.md). A revisão das imagens comprimidas na interface cabe à Fase 2.

Referências de governança em `claude/governance/APPROVED_DECISIONS.md`, especialmente IM07-61, IM07-64 a IM07-67 e IM07-79 a IM07-81.

## Fase 1A — Rodada 02 · Identidade verbal e tom de voz

Diretrizes aprovadas pelo proprietário em 17/12/2026. Aplicam-se aos dois públicos definidos na Rodada 01.

| Pergunta | Escolha | Diretriz |
|---|---|---|
| 06 · Pessoa gramatical | D | Voz híbrida editorial. Preferir a voz impessoal na narrativa, a terceira pessoa na apresentação do Estúdio e linguagem direta no Contato. Reservar a primeira pessoa do plural exclusivamente para princípios e método. |
| 07 · Linguagem poética | B, com momentos de C | Redação editorial e sensorial. Usar passagens poéticas pontuais, sobretudo no Hero e no Manifesto. Conferir as descrições de espaços, luz e materiais com as imagens de cada projeto. |
| 08 · Vocabulário | Aprovado com acréscimos | Usar o repertório abaixo como orientação. Evitar expressões que sugiram prática profissional real. |
| 09 · Ritmo | B | Alternar frases curtas e médias em ritmo natural. Os intervalos abaixo orientam a redação. |
| 10 · Natureza conceitual | B | Identificação contextual, conforme a distribuição abaixo. |
| 11 · Autoria | C | Crédito discreto no rodapé com link para o portfólio profissional. Nome e URL a definir. Atribuir apenas as responsabilidades efetivas do autor. |
| 12 · Idioma | A | Português brasileiro em toda a interface, preservando nomes próprios e termos técnicos necessários. |

### Repertório editorial

- **Espaço** — lugar, paisagem, pátio, jardim, horizonte, escala, proporção e percurso.
- **Materialidade** — madeira, pedra, concreto, textura, matéria, transparência, sombra e luz natural.
- **Experiência** — habitar, permanência, convívio, silêncio, intimidade, cotidiano, acolhimento e contemplação.
- **Termos técnicos quando necessários** — implantação, volumetria, orientação solar, ventilação cruzada, fachada, planta, topografia, circulação e vãos.
- **Evitar na comunicação institucional** — “luxo incomparável”, “sofisticação”, “exclusividade”, “excelência”, “experiência única”, “projetos dos sonhos”, “transformamos sonhos em realidade”, “soluções inovadoras”, “arquitetura que inspira”, “cada detalhe importa” e “mais do que arquitetura”.
- **Evitar também expressões que impliquem prática profissional real** — “nossos clientes”, “entregamos”, “obras concluídas”, “anos de experiência”, “premiado”, “depoimentos” e formulações equivalentes.

### Extensões de referência

| Conteúdo | Palavras |
|---|---|
| Descritor do Hero | 2–5 |
| Frase de posicionamento | 10–22 |
| Manifesto | 60–90 |
| Introdução de projeto | 20–40 |
| Descrição individual de projeto | 150–250 |
| Cada etapa do Método | 20–40 |
| Apresentação do Estúdio | 50–90 |
| Abertura do Contato | 10–25 |
| Frase opcional do rodapé | Até 15 |

### Identificação contextual

Preservar a narrativa arquitetônica no Hero. Identificar a seleção como conceitual em Projetos e usar “Projeto conceitual” na ficha de cada projeto. Explicar no Estúdio que o escritório é fictício e esclarecer a finalidade do contato na seção correspondente. Identificar no rodapé o portfólio profissional de desenvolvimento front-end. Explicitar o caráter conceitual nas descrições para buscadores e manter os dados estruturados coerentes com essa finalidade.

O nome do autor e o destino do crédito permanecem em aberto.

## Fase 1A — Rodada 03 · Hero e mensagem principal

Decisões aprovadas pelo proprietário em 17/12/2026, conforme UX §6.1 e UX04-09.

| Pergunta | Escolha | Conteúdo e apresentação |
|---|---|---|
| 13 · Descritor de atividade (C-01b) | B | Arquitetura residencial contemporânea |
| 14 · Posicionamento (C-02) | A | Cada casa nasce da relação entre o lugar e a vida de quem a habita. |
| 15 · Link do Hero | B | “Ver projetos”, link textual discreto para `#projetos`. |
| 16 · Hierarquia de leitura | B | Um único H1 em duas linhas visuais, com “Studio Arch” em destaque e o descritor abaixo. Manter o travessão visualmente oculto e disponível para tecnologias assistivas. |

**Complemento da Fase 1C (IM07-122 a IM07-124).** Usar 01.03 R01 da Mata no Hero em 3:2, com cinco colunas de texto e sete de imagem no desktop, quatro para cada no tablet e texto antes da imagem no celular. H1, posicionamento e link ficam em área opaca separada da visualização, conforme UX04-12. Nenhum texto sobre as imagens. Usar “visualizações conceituais” para as imagens no site e na procedência. Indicação aprovada junto à seleção e nas páginas individuais — “Visualizações conceituais geradas com IA.” No Hero e junto à maquete do Campo no Estúdio (C-21), usar “Visualização conceitual gerada com IA.”

**Critério de verificação do H1.** Conferir que o nome acessível calculado seja exatamente “Studio Arch — Arquitetura residencial contemporânea”, com espaços ao redor do travessão. A frase de posicionamento vem em um parágrafo separado.

**Diretriz para a Rodada 04 (C-10).** O Manifesto deve desenvolver a relação entre o lugar e a vida cotidiana sem repetir a frase do Hero. A escolha da imagem (C-16) ocorreu na Fase 1C.

## Fase 1A — Rodada 04 · Manifesto (C-10)

Decisões aprovadas pelo proprietário em 17/12/2026.

| Pergunta | Escolha | Diretriz |
|---|---|---|
| 17 · Título | A | Manifesto (H2). |
| 18 · Texto | A | “A leitura do lugar” identifica a proposta internamente. O corpo aprovado segue abaixo. |
| 19 · Distribuição | C | Três parágrafos semânticos. Título e texto formam um bloco único de leitura (MO05-05). |
| 20 · Hierarquia visual | B | Título discreto e corpo do texto em destaque, preservando o H2 e os parágrafos. |

### Texto aprovado

Antes do desenho, há o terreno. A direção do sol, o caminho do vento, as árvores que permanecem e a paisagem que se abre ao longe.

Há também os pequenos gestos do cotidiano. O café da manhã junto à janela, a mesa que reúne a família, o silêncio de um quarto voltado para o jardim.

É desse encontro que surgem as primeiras decisões de arquitetura.

**Contagem dos textos propostos.** Sem títulos, a versão A tem 65 palavras (26, 29 e 10 por parágrafo), a B tem 66 e a C tem 68.

**Diretriz para a Rodada 05 (C-11).** O Manifesto mostra o que é observado. O Método mostra como essas observações se transformam em decisões de projeto, sem repetir a leitura do sol, do vento e da vegetação.

## Fase 1A — Rodada 05 · Método (C-11)

Decisões do proprietário em 17/12/2026.

| Pergunta | Escolha | Diretriz |
|---|---|---|
| 21 · Título | A | Método (H2). |
| 22 · Quantidade | C | Cinco etapas. A quantidade confirmada atende à condição 2 do G6 para G-08. As demais condições permanecem vigentes. |
| 23 · Nomenclatura | A | Títulos técnicos em H3 e descrições acessíveis. |
| 24 · Conteúdo | D | As cinco descrições estão aprovadas. Na revisão final das etapas 02 a 04, o proprietário escolheu “área externa” na etapa 03 para reservar “varanda” à etapa 05. |
| 25 · Relação com o 3D | A | Intenção narrativa, com validação técnica posterior no 07.7. |
| 26 · Link para Contato | A | Sem link ao fim da seção. A leitura segue para Estúdio. |

### Descrições do Método

**01 — Programa**

Os hábitos de quem mora indicam quais espaços a casa precisa ter. Uma mesa que acolhe encontros frequentes, por exemplo, pode definir o tamanho da sala.

**02 — Implantação**

A posição da casa no terreno define quais ambientes se abrem para a paisagem, quais pedem mais privacidade e quanto espaço se reserva ao jardim.

**03 — Organização espacial**

A planta aproxima a cozinha da área externa e permite chegar aos quartos sem atravessar a sala, preservando o descanso mesmo quando a casa recebe visitas.

**04 — Aberturas**

A altura de uma janela determina o que se vê de dentro e quanto do ambiente fica à vista de quem passa pelo lado de fora.

**05 — Materialidade**

A escolha dos materiais acompanha o uso dos espaços. Na passagem da sala para a varanda, a textura do piso pode marcar a transição.

**Contagem.** 26, 25, 26, 26 e 24 palavras, respectivamente. Total de 127 palavras, excluídos os títulos e a numeração.

**Acessibilidade na implementação.** Manter uma lista ordenada semântica com cinco itens. Se a numeração visual “01 —” for texto adicional, ocultar apenas esse prefixo das tecnologias assistivas com `aria-hidden="true"`. Preservar o título de cada etapa e verificar com leitor de tela que a posição não seja anunciada duas vezes.

**Intenção narrativa para G-08.** Programa → massa inicial. Implantação → posição no plano de referência. Organização espacial → volumes e vazios. Aberturas → recortes e acessos. Materialidade → consolidação dos planos e diferenciação sutil das superfícies. A leitura deve funcionar integralmente sem a cena.

## Fase 1A — Rodada 06 · Estúdio

Decisões do proprietário em 17/12/2026.

| Pergunta | Escolha | Diretriz |
|---|---|---|
| 27 · Título | A | Estúdio (H2). |
| 28 · Equilíbrio editorial | B | Dois parágrafos dedicados à arquitetura e à experiência digital, respectivamente. |
| 29 · Texto institucional (C-12) | A | Texto aprovado abaixo, com 53 palavras. |
| 30 · Pessoas e reconhecimentos | A | C-17 e C-18 não aplicáveis ao escopo atual. Omitir pessoas, biografias, prêmios e reconhecimentos. O crédito profissional fica no rodapé. |
| 31 · Imagem opcional (C-21) | B | Preferir maquete de um dos quatro projetos. Na curadoria da Fase 1C, conferir se a geometria corresponde à do projeto. Se não corresponder, usar maquete volumétrica genérica, sem atribuição a projeto específico, ou a alternativa A, exclusivamente tipográfica. |
| 32 · Tecnologias | A, condicionada | Omitir a lista de tecnologias no site arquitetônico desde que o crédito do rodapé leve a um estudo de caso ou ao repositório do projeto. |

**C-21 · Seleção final (IM07-124).** Usar a maquete conceitual R01 da Casa entre Dois Terreiros junto aos dois parágrafos.

### Texto aprovado

O Studio Arch é um escritório fictício de arquitetura residencial contemporânea. Seus quatro projetos conceituais exploram diferentes maneiras de morar no Brasil.

Este site faz parte de um portfólio profissional de desenvolvimento front-end. A sequência das imagens, o ritmo dos textos e a navegação traduzem para a tela o percurso por cada casa.

### Dependência para a Rodada 08 · Crédito do rodapé

A decisão 32 especifica o destino do link previsto na decisão 11. Definir o nome do autor e escolher o link direto para o estudo de caso ou para o repositório do Studio Arch. Conferir se o recrutador consegue acessar o destino. Uma página genérica do portfólio não atende à condição. Se nenhum dos dois destinos estiver disponível, retomar a decisão 32 com o proprietário.

<a id="rodada-07"></a>

## Fase 1A — Rodada 07 · Contato

Decisões do proprietário em 17/12/2026. [Complementos IM07-85 a IM07-92](../../../claude/governance/APPROVED_DECISIONS.md). O 07.4 prepara a seção e os canais. O formulário funcional pertence ao 07.5.

| Pergunta | Escolha | Decisão |
|---|---|---|
| 33 · Finalidade | C | Formulário de demonstração e contato profissional real em caminhos distintos (IM07-88). |
| 34 · Funcionamento | B | Validação no servidor, sem entrega externa ou armazenamento intencional das submissões. Campo isca (honeypot), tempo mínimo de preenchimento e limite de requisições em conjunto, sem CAPTCHA (IM07-86, IM07-87). |
| 35 · Campos | B | Nome, e-mail, tipo de projeto e localização obrigatórios. Prazo previsto e mensagem opcionais. Sem investimento. Opção de preenchimento com dados de exemplo aprovada, forma a definir no 07.5 (IM07-85, IM07-90). |
| 36 · Canais | B | LinkedIn a definir antes da publicação e e-mail profissional opcional (IM07-88 complementada pela IM07-95). |
| 37 · Título | A | Contato (H2). |
| 38 · Abertura | A | “Explore o formulário de demonstração ou entre em contato com o responsável pelo desenvolvimento do Studio Arch.” |
| 39 · Aviso | A | Antes do preenchimento, “Formulário de demonstração. Utilize dados fictícios. As informações serão validadas no servidor, sem envio de mensagens.” Manter o link para a política de privacidade (IM07-89). |
| 40 · Botão | B | “Simular envio” (07.5, IM07-86). |
| 41 · Retorno | A | Sem prazo de resposta prometido (IM07-91). |
| 42 · Páginas individuais | Ajuste do proprietário | “Próximo projeto” como caminho principal. No máximo um link simples “Contato” no bloco final, sem frase de continuação (IM07-92). |

Até o formulário funcionar, manter o marcador provisório no 07.4 para evitar um convite a usar uma interação indisponível. No 07.5, conferir a acessibilidade da confirmação e o comportamento sem JavaScript. A política final depende da verificação do processamento efetivo.

<a id="rodada-08"></a>

## Fase 1A — Rodada 08 · Rodapé, crédito profissional e SEO

Decisões do proprietário em 17/12/2026. [Complementos IM07-93 a IM07-98](../../../claude/governance/APPROVED_DECISIONS.md). Correção da decisão 34 incorporada à Rodada 07 e à IM07-87.

| Pergunta | Escolha | Decisão |
|---|---|---|
| 43 · Frase institucional (C-22) | A | Omitir a frase opcional. |
| 44 · Identificação conceitual | A, revista na decisão 54 | Projeto conceitual de arquitetura. |
| 45 · Crédito | B, revista na decisão 54 | Design e desenvolvimento front-end por [Nome]. |
| 46 · Destino do crédito | C | Primeiro, link direto para o repositório acessível ao recrutador com README em formato de estudo de caso provisório. Depois, link direto para o estudo de caso dedicado. |
| 47 · Dados institucionais (C-19) | A | Omitir sede, endereço, razão social, CNPJ, CAU, responsáveis técnicos, telefone, redes e horários comerciais do escritório fictício. As localizações conceituais dos projetos pertencem às fichas. |
| 48 · Título principal | A | Studio Arch — Arquitetura residencial contemporânea |
| 49 · Descrição principal (C-15) | A | Studio Arch é um projeto conceitual de arquitetura residencial contemporânea brasileira, criado para um portfólio de desenvolvimento front-end. |
| 50 · Páginas individuais | A | Título “[Nome do projeto] — Studio Arch”. Descrição “[Nome do projeto] é um estudo conceitual de arquitetura residencial em [localização]. [Síntese da decisão arquitetônica principal.]” Individualizar o texto na Fase 1B. |
| 51 · Imagens sociais | A | Recortes sem texto, derivados do Hero para a principal e privacidade e da capa para cada projeto. Respeitar o limite de 1200 × 630 px e 300 KB, autorização e texto alternativo contextual. Manter `summary` enquanto faltar imagem válida. |
| 52 · Dados estruturados | B | Na principal, `WebSite` e `CreativeWork` para o projeto digital. Retirar a representação comercial do escritório fictício e revisar `publisher` e `creator`. `Person` para a autoria digital somente com autorização. Manter `CreativeWork` e `BreadcrumbList` dos estudos sem atribuir autoria arquitetônica ao desenvolvedor. Estrutura confirmada na Fase 1D (IM07-126). |
| 53 · Composição do rodapé | A | Três grupos em superfície inversa. Marca e identificação conceitual, navegação e contato profissional. Identificação e crédito juntos, nessa ordem (decisão 54). Preservar o link de privacidade. Empilhar em telas pequenas e preservar a navegação sem JavaScript. |

### Dependências de publicação

- Definir nome profissional, LinkedIn e URL do repositório antes de publicar o site. O e-mail profissional pode ser omitido em Contato, menu móvel e rodapé sem deixar marcador ou link vazio. O campo e-mail do formulário demonstrativo continua obrigatório.
- Antes de tornar o repositório público, revisar segredos em todo o histórico a publicar, decidir a visibilidade de `claude/` e `docs/` e preparar o README como estudo de caso provisório. Verificar o acesso público ao destino do crédito antes de ativar o link. A decisão 32 continua condicionada ao acesso ao material técnico.

## Fase 1A — Rodada 09 · Consolidação editorial aprovada

O proprietário aprovou a leitura integrada das decisões 01 a 53 em 17/12/2026, com o ajuste do rodapé já incorporado às decisões 44, 45 e 53.

| Trecho | Verificação editorial | Dependência |
|---|---|---|
| Hero → Manifesto | A frase de posicionamento introduz a relação entre lugar e vida. O Manifesto desenvolve a ideia com cenas do cotidiano. | Usar 01.03 R01 da Mata (C-16, IM07-123). |
| Projetos → Método | Os quatro estudos devem mostrar decisões espaciais concretas. A mesa e a janela do Manifesto reaparecem no Método como decisões sobre dimensões e privacidade. | Aplicar as [fichas e a ordem editorial aprovadas](portfolio-07.4.md). Preservar as pendências de publicação. |
| Estúdio → Contato | O Estúdio identifica a ficção e a autoria digital. O Contato separa a simulação do canal profissional. | Ativar a abertura que convida a testar o formulário somente quando o fluxo funcionar no 07.5. |
| Rodapé e SEO | A identificação conceitual aparece também fora da página inicial. O crédito conduz ao material técnico. | Aplicar a [decisão 01 da Fase 1D](validacao-tecnica-07.4.md) e cumprir os pré-requisitos de publicação. |

| Pergunta | Decisão do proprietário |
|---|---|
| 54 · Consolidação | Aprovada. Unificar identificação e crédito no rodapé, mantendo a descrição SEO da decisão 49 integralmente. |
| 55 · Encerramento | Fase 1A aprovada e concluída. |
| 56 · Continuidade | Iniciar o briefing da Fase 1B com as diretrizes de ficha abaixo. |
| 57 · Registro | Commit exclusivamente documental da Fase 1A, com listagem e conferência prévia dos arquivos e do rastreamento deste briefing. |

### Rodapé consolidado

> Projeto conceitual de arquitetura.
>
> Design e desenvolvimento front-end por [Nome].

Usar um único bloco nessa ordem. Manter o destino do crédito definido na decisão 46. A aprovação editorial não autoriza publicar o site ou o repositório nem encerra a Etapa 07.

### Diretrizes para as quatro fichas individuais na Fase 1B

- Identificar o status como “Projeto conceitual”. Usar os rótulos “Ano do estudo” e “área prevista” quando houver área, sem sugerir execução.
- Registrar em cada ficha interna a verificação do título, resumo, descrição, metadados e legendas contra as expressões proibidas e equivalentes da Rodada 02. Anotar resultado e ajustes pendentes.
- Incluir em cada ficha interna um registro de procedência por imagem com identificação do arquivo ou reserva, função, origem, autoria, condições de uso, crédito exigido e aprovação do proprietário (IM07-70). Marcar lacunas como pendentes e conferir o acervo na Fase 1C.
- Usar a correspondência entre Manifesto e Método como referência editorial flexível. As soluções espaciais podem variar livremente entre os estudos.
