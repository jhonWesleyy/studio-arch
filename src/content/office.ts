import type { Office } from "../types/content";
import { hero, model, sharingImage } from "./images";

export const office: Office = {
  imageUsage: "preview", // IM07-130. A autorização não inclui a publicação definitiva.
  hero,
  model,
  sharingImage,
  name: "Studio Arch",
  descriptor: "Arquitetura residencial contemporânea",
  positioning: "Cada casa nasce da relação entre o lugar e a vida de quem a habita.",
  searchDescription:
    "Studio Arch é um projeto conceitual de arquitetura residencial contemporânea brasileira, criado para um portfólio de desenvolvimento front-end.",
  manifesto: [
    "Antes do desenho, há o terreno. A direção do sol, o caminho do vento, as árvores que permanecem e a paisagem que se abre ao longe.",
    "Há também os pequenos gestos do cotidiano. O café da manhã junto à janela, a mesa que reúne a família, o silêncio de um quarto voltado para o jardim.",
    "É desse encontro que surgem as primeiras decisões de arquitetura.",
  ],
  steps: [
    {
      title: "Programa",
      description:
        "Os hábitos de quem mora indicam quais espaços a casa precisa ter. Uma mesa que acolhe encontros frequentes, por exemplo, pode definir o tamanho da sala.",
    },
    {
      title: "Implantação",
      description:
        "A posição da casa no terreno define quais ambientes se abrem para a paisagem, quais pedem mais privacidade e quanto espaço se reserva ao jardim.",
    },
    {
      title: "Organização espacial",
      description:
        "A planta aproxima a cozinha da área externa e permite chegar aos quartos sem atravessar a sala, preservando o descanso mesmo quando a casa recebe visitas.",
    },
    {
      title: "Aberturas",
      description:
        "A altura de uma janela determina o que se vê de dentro e quanto do ambiente fica à vista de quem passa pelo lado de fora.",
    },
    {
      title: "Materialidade",
      description:
        "A escolha dos materiais acompanha o uso dos espaços. Na passagem da sala para a varanda, a textura do piso pode marcar a transição.",
    },
  ],
  studio: [
    "O Studio Arch é um escritório fictício de arquitetura residencial contemporânea. Seus quatro projetos conceituais exploram diferentes maneiras de morar no Brasil.",
    "Este site faz parte de um portfólio profissional de desenvolvimento front-end. A sequência das imagens, o ritmo dos textos e a navegação traduzem para a tela o percurso por cada casa.",
  ],
  author: "[Nome]",
  contactInvitation:
    "Explore o formulário de demonstração ou entre em contato com o responsável pelo desenvolvimento do Studio Arch.",
  contact: "[CONTEÚDO: LinkedIn profissional]",
  demonstration:
    "Formulário de demonstração. Utilize dados fictícios. As informações serão validadas no servidor, sem envio de mensagens.",
  privacy: {
    body: "[CONTEÚDO: política de privacidade revisada (C-09)]",
    description: "[CONTEÚDO: descrição curta da política de privacidade]",
  },
  provisorio: true,
};
