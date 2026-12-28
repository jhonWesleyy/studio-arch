import type { Project } from "../types/content";
import { forest, city, coast, country } from "./images";
export const projects: readonly Project[] = [
  {
    title: "Casa na Cota das Copas",
    slug: "casa-na-cota-das-copas",
    location: "Serra da Mantiqueira, SP",
    typology: "Residência unifamiliar · Casa de serra",
    area: "336 m²",
    year: 2026,
    order: 1,
    provisorio: false,
    summary:
      "Na encosta, o piso segue em linha reta enquanto o terreno desce. Uma varanda de madeira leva a sala à altura das copas.",
    description: [
      "A chegada se faz pela parte alta da encosta. Uma passarela curta de madeira encontra a casa no ponto em que o caminho da mata termina. Da entrada já se vê, do outro lado da sala, um banco comprido sob a cobertura.",
      "O banco marca a borda de uma varanda que muda de largura ao longo da fachada. Diante da cozinha, há espaço para uma mesa e para a passagem de quem traz os pratos. Mais adiante, a varanda se estreita junto à biblioteca. Ali, uma cadeira cabe entre a estante e a primeira fileira de galhos.",
      "A planta acompanha uma curva de nível. Os três quartos ocupam a ala mais próxima da terra, com janelas voltadas para um jardim estreito entre a casa e a encosta. Na face oposta, pilares delgados sustentam o piso acima do declive.",
      "Do caminho de chegada até a ponta da varanda, os pés se mantêm na mesma altura. O olhar, que começa junto às raízes, termina entre as folhas.",
    ],
    searchDescription:
      "Casa na Cota das Copas é um estudo conceitual de arquitetura residencial na Serra da Mantiqueira, SP. A varanda avança sobre o declive até a altura das copas.",
    ...forest,
  },
  {
    title: "Casa Duas Soleiras",
    slug: "casa-duas-soleiras",
    location: "Grande São Paulo, SP",
    typology: "Residência unifamiliar · Casa urbana",
    area: "420 m²",
    year: 2026,
    order: 2,
    provisorio: false,
    summary:
      "Duas entradas em eixos diferentes separam a rua do pátio central. No intervalo entre elas, um banco de concreto oferece uma pausa à sombra.",
    description: [
      "Da calçada, uma porta de madeira recuada interrompe o plano de concreto. Ao atravessar a primeira soleira, quem chega encontra um pequeno jardim aberto para o céu. A segunda porta fica à esquerda, fora do campo de visão da rua.",
      "O intervalo entre as duas portas tem a largura de um cômodo. Um banco acompanha a parede, com espaço para deixar as compras ou esperar alguém. Um trecho coberto protege o banco e a passagem até a segunda porta nos dias de chuva.",
      "Depois da segunda soleira, a casa se organiza em torno de um pátio quadrado. A cozinha ocupa um dos lados, a sala ocupa o outro. Entre as duas, uma galeria coberta permite dar a volta no jardim sem entrar na sala.",
      "No andar superior, os três quartos se voltam para o pátio. Painéis móveis de madeira permitem escolher quanto se vê da galeria e quanto do interior dos quartos fica à vista.",
    ],
    searchDescription:
      "Casa Duas Soleiras é um estudo conceitual de arquitetura residencial na Grande São Paulo, SP. Duas portas fora de eixo resguardam o pátio central.",
    ...city,
  },
  {
    title: "Casa Sombra de Maré",
    slug: "casa-sombra-de-mare",
    location: "Litoral Norte, AL",
    typology: "Residência unifamiliar · Casa de praia",
    area: "528 m²",
    year: 2026,
    order: 3,
    provisorio: false,
    summary:
      "Sob uma cobertura baixa, dois muros de pedra clara enquadram o mar. A sombra avança e recua sobre o piso da varanda.",
    description: [
      "Na volta da praia, o caminho mais curto até a cozinha passa por uma ducha a céu aberto. Há um nicho na pedra para deixar as sandálias e um banco onde se pode sentar com os pés ainda molhados. Dali já se ouve o movimento de quem prepara o almoço.",
      "A cobertura acompanha a linha da costa. No centro da casa, dois muros de pedra clara atravessam a sala e avançam até a varanda. Entre eles, as portas de vidro se recolhem por inteiro. A mesa comprida fica sob o beiral, perto o bastante da cozinha para que os pratos passem de mão em mão.",
      "À esquerda de quem olha para o mar, quatro suítes dividem a mesma varanda. Cada uma tem um painel de madeira que desliza para resguardar o quarto sem fechar a passagem.",
      "Ao longo da tarde, a borda da sombra muda de lugar. As cadeiras de palha acompanham esse movimento, ora perto da mesa, ora de frente para o mar.",
    ],
    searchDescription:
      "Casa Sombra de Maré é um estudo conceitual de arquitetura residencial no litoral norte de Alagoas. Dois muros de pedra clara enquadram o mar.",
    ...coast,
  },
  {
    title: "Casa entre Dois Terreiros",
    slug: "casa-entre-dois-terreiros",
    location: "Campo das Vertentes, MG",
    typology: "Residência unifamiliar · Casa de campo",
    area: "612 m²",
    year: 2026,
    order: 4,
    provisorio: false,
    summary:
      "Três pavilhões de concreto pigmentado deixam entre si dois terreiros. Um recebe quem chega pela estrada. O outro prolonga a cozinha até o campo.",
    description: [
      "O primeiro terreiro tem chão de saibro. É por ele que se chega ao ateliê, uma sala com portas largas e uma bancada encostada à janela. Nos dias em que o trabalho pede mais espaço, basta abrir as portas e levar os cavaletes para fora.",
      "Uma galeria coberta liga os três pavilhões pela parte alta do terreno. No meio do caminho, uma porta dá acesso à cozinha. Do outro lado dela aparece o segundo terreiro, com uma árvore que faz sombra sobre a mesa de almoço.",
      "A cozinha ocupa o centro da casa. Em direção ao vale, o mesmo telhado abriga a sala e, mais adiante, um alpendre. Os quartos ficam no último pavilhão, com as janelas voltadas para o campo e o acesso pela galeria.",
      "De longe, as três empenas de concreto pigmentado acompanham a cor da terra. Entre elas, o olhar atravessa os dois terreiros até a galeria que une os fundos da casa.",
    ],
    searchDescription:
      "Casa entre Dois Terreiros é um estudo conceitual de arquitetura residencial no Campo das Vertentes, MG. Três pavilhões organizam a vida ao ar livre.",
    ...country,
  },
].toSorted((a, b) => a.order - b.order);

export function findProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

/** Vizinhos na ordem da seleção, que é circular nas duas pontas (UX §6.4). */
export function neighborProjects(slug: string): { previous: Project; next: Project } | undefined {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1 || projects.length < 2) return undefined;
  const previous = projects.at(index - 1);
  const next = projects[(index + 1) % projects.length];
  return previous && next && { previous, next };
}
