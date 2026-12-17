# Passagem: sistema da marca para o repositório

**Origem:** conversa no Claude (chat) de 2026-12-16, com a aba Design.
**Destino:** Claude Code, no repositório do projeto. Encaixe sugerido: junto do Incremento 07.4 ou num incremento próprio, a critério do usuário.
**Natureza:** material de entrada para registro e implementação. Este arquivo **não** é um registro de aprovação; o registro é feito em `claude/governance/APPROVED_DECISIONS.md`, conforme as regras de registro.

## 0. Nome do escritório: já resolvido

A troca de "Arch Studio" para **Studio Arch** foi registrada na **IM07-59** (2026-12-16) e aplicada no repositório (commits `1551b2e` e `d783282`). A IM07-59 deixa o **C-03 (logotipo/marca) aberto**, porque a logo foi aprovada fora do repositório. Esta passagem fecha o C-03.

## 1. O que foi aprovado

Aprovação explícita do usuário em 2026-12-16 ("sistema de marca aprovado"), sobre a página "Sistema da marca" do canvas de logos.

**Símbolo — planta áurea.** Retângulo áureo (1 : 1,618) dividido em quadrados sucessivos, como uma planta baixa em que cada cômodo é um quadrado; a espiral áurea atravessa os cômodos como circulação e termina numa semente.

**Três versões, uma identidade:**

| Versão | Arranjo | Uso |
|---|---|---|
| Principal | Horizontal: símbolo + `STUDIO ARCH` numa linha | Primeira escolha: cabeçalho do site, assinatura de e-mail, documentos, apresentações |
| Secundária | Empilhada: símbolo + `STUDIO` pequeno sobre `ARCH` grande | Quando a principal não cabe bem: rodapé, seção Estúdio, avatar, capa do portfólio, impressos |
| Símbolo | Só a planta áurea | Favicon, ícone de aplicativo, avatares pequenos |

**Tipografia:** Source Sans 3, caixa alta; STUDIO em peso 400, ARCH em 600 (pesos já existentes na escala; nenhum token novo). Espaçamento entre letras: principal 0,18em; secundária 0,32em no rótulo e 0,08em em ARCH.

**Cores (tokens existentes, nenhum TC):**
- Fundo claro: símbolo e ARCH em `neutral.900`; STUDIO em `color.text.secondary` (`neutral.600`); espiral e semente em `earth.700`.
- Fundo escuro (`color.surface.inverse`): símbolo e ARCH em `color.text.inverse`; STUDIO em `neutral.400`. Argila nunca sobre o escuro (2,21:1).

**Regras de uso aprovadas:**
- Área de proteção: altura do símbolo ÷ φ em todos os lados.
- Espaço entre símbolo e texto: altura do símbolo ÷ φ².
- Tamanho mínimo: principal 140 px de largura; secundária 200 px. Abaixo disso, só o símbolo.
- Não distorcer, girar nem recolorir; não aplicar sobre foto sem superfície opaca; não trocar fonte, peso ou caixa; não misturar com variantes descartadas.

## 2. Registro proposto para `APPROVED_DECISIONS.md`

Numeração a confirmar pelo agente responsável: a série da Etapa 07 chega hoje à IM07-59 (IM07-58 = testes de foco no WebKit; IM07-59 = nome). Texto proposto:

| ID | Decisão | Aprovador | Data | Impacto |
|---|---|---|---|---|
| IM07-60 | Sistema da marca: símbolo "planta áurea" (retângulo áureo em quadrados com espiral) e três versões — principal horizontal, secundária empilhada e símbolo —, cada uma para fundo claro e escuro. Source Sans 3 em caixa alta, STUDIO 400 e ARCH 600; cores só de tokens existentes, argila só sobre fundo claro. Regras: área de proteção = altura do símbolo ÷ φ; mínimo 140 px (principal) e 200 px (secundária), abaixo só o símbolo. Sem token novo. Fecha o C-03. | Usuário, proprietário do projeto | 2026-12-16 | `public/brand/`; `src/app/icon.svg`; `design-system.md` (acréscimo na seção 17); cabeçalho e rodapé; C-03 |

## 3. Arquivos entregues

Seis SVGs, com o texto convertido em contorno (não dependem da fonte instalada; gerados a partir de `source-sans-3-latin-wght-normal.woff2` do próprio projeto):

| Arquivo | Versão | Fundo |
|---|---|---|
| `studio-arch-principal.svg` | Principal | Claro |
| `studio-arch-principal-inverso.svg` | Principal | Escuro |
| `studio-arch-secundaria.svg` | Secundária | Claro |
| `studio-arch-secundaria-inverso.svg` | Secundária | Escuro |
| `studio-arch-simbolo.svg` | Símbolo | Claro |
| `studio-arch-simbolo-inverso.svg` | Símbolo | Escuro |

Salvos como rascunho em `docs/deliverables/stage-07-implementation/marca/` (pasta de trabalho da etapa, O5). Destino final, na implementação: `public/brand/`. Cada SVG tem `<title>` e `role="img"`.

## 4. Passos no repositório

### Sistema da marca (IM07-60)

0. Registrar a decisão (seção 2) e atualizar `CURRENT_STATUS.md`, com a aprovação do usuário.
1. Copiar os SVGs de `marca/` para `public/brand/`.
2. Favicon: `src/app/icon.svg` a partir do símbolo (convenção de arquivos de metadados do Next.js). Conferir a legibilidade a 16 px.
3. Documentação: acréscimo na seção 17 do `design-system.md` (nova versão) com o sistema da marca, sem reescrever seções aprovadas.
4. Uso no cabeçalho (principal) e no rodapé (secundária, versão inversa sobre `Section inverse`). O cabeçalho e o rodapé já existem desde o 07.3 (`app/_components/`); trocar o nome em texto pela logomarca é mudança em componente aprovado, então segue o fluxo normal de incremento, com:
   - `<img>` com `alt` igual ao nome do escritório (ou link da logo com nome acessível) e dimensões explícitas, para não gerar CLS;
   - SVG como arquivo em `public/`, não inline. Confirmar se a regra de lint contra cores literais (IM07-27) alcança arquivos SVG antes de decidir;
   - altura do cabeçalho mantida (`h-20`, IM07-49).

## 5. Referências

- Canvas de logos (aba Design): páginas "Opções", "Mesclas", "Planta áurea: textos" e "Sistema da marca".
- Design System "Studio Arch — Design System" (aba Design): grupo de assets **Logos**, com `README` de uso.
