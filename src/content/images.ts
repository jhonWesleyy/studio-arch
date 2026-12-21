import type { ContentImage } from "../types/content";

// IM07-130. O uso do acervo é restrito à prévia por office.imageUsage.
function generated(src: ContentImage["src"], alt: string, social = false) {
  return {
    src,
    width: social ? 1200 : 1536,
    height: social ? 630 : 1024,
    origin: "generated",
    creditRequired: true,
    provisorio: false,
    decorative: false,
    text: { alt, credit: "Studio Arch — visualização conceitual" },
  } satisfies ContentImage;
}

const view0101 = generated(
  "/images/projetos/casa-na-cota-das-copas/01.01.webp",
  "Pilares de concreto sustentam uma varanda de madeira sobre o declive entre as árvores.",
);
const view0102 = generated(
  "/images/projetos/casa-na-cota-das-copas/01.02.webp",
  "Passarela de madeira entre troncos liga a trilha à entrada da casa elevada.",
);
const view0103 = generated(
  "/images/projetos/casa-na-cota-das-copas/01.03.webp",
  "O corredor atravessa o estar e termina diante do banco de madeira na varanda, à altura das copas.",
);
const view0105 = generated(
  "/images/projetos/casa-na-cota-das-copas/01.05.webp",
  "Uma poltrona de madeira e linho fica entre a estante e as portas de correr abertas para a varanda.",
);
const view0104 = generated(
  "/images/projetos/casa-na-cota-das-copas/01.04.webp",
  "Mesa com seis cadeiras na parte larga da varanda, à altura das copas.",
);
const view0106 = generated(
  "/images/projetos/casa-na-cota-das-copas/01.06.webp",
  "A janela do quarto enquadra dois troncos e samambaias no jardim de encosta.",
);
export const forest = {
  cover: view0101,
  gallery: [view0102, view0103, view0105, view0104, view0106],
  sharingImage: generated(
    "/images/projetos/casa-na-cota-das-copas/social-01.01.jpg",
    "Visualização conceitual da Casa na Cota das Copas. A casa se eleva sobre pilares de concreto na encosta arborizada.",
    true,
  ),
};

const view0201 = generated(
  "/images/projetos/casa-duas-soleiras/02.01.webp",
  "Uma árvore sombreia o pátio entre a galeria de concreto, a cozinha envidraçada e os painéis de madeira do andar superior.",
);
const view0202 = generated(
  "/images/projetos/casa-duas-soleiras/02.02.webp",
  "Uma porta recuada de madeira escura interrompe a fachada de concreto junto à calçada.",
);
const view0203 = generated(
  "/images/projetos/casa-duas-soleiras/02.03.webp",
  "Banco sob a laje à direita do jardim de entrada e porta à esquerda.",
);
const view0204 = generated(
  "/images/projetos/casa-duas-soleiras/02.04.webp",
  "Da sala, vê-se a árvore do pátio central entre a cozinha envidraçada à esquerda e a escada à direita.",
);
const view0205 = generated(
  "/images/projetos/casa-duas-soleiras/02.05.webp",
  "Da bancada da cozinha, a galeria contorna o canteiro até a sala envidraçada à direita.",
);
const view0206 = generated(
  "/images/projetos/casa-duas-soleiras/02.06.webp",
  "Painéis de madeira parcialmente abertos enquadram a copa da árvore e a ala oposta do pátio.",
);
export const city = {
  cover: view0201,
  gallery: [view0202, view0203, view0204, view0205, view0206],
  sharingImage: generated(
    "/images/projetos/casa-duas-soleiras/social-02.01.jpg",
    "Visualização conceitual da Casa Duas Soleiras. A árvore do pátio projeta sombras junto à cozinha envidraçada.",
    true,
  ),
};

const view0301 = generated(
  "/images/projetos/casa-sombra-de-mare/03.01.webp",
  "Do salão, dois muros de pedra clara e o forro de madeira enquadram a vegetação baixa e o mar.",
);
const view0302 = generated(
  "/images/projetos/casa-sombra-de-mare/03.02.webp",
  "À esquerda, a mesa na varanda. À direita, quatro módulos de venezianas sob a mesma cobertura.",
);
const view0303 = generated(
  "/images/projetos/casa-sombra-de-mare/03.03.webp",
  "Ducha a céu aberto ao lado de um banco de pedra e de um nicho com duas sandálias.",
);
const view0304 = generated(
  "/images/projetos/casa-sombra-de-mare/03.04.webp",
  "Mesa com seis cadeiras entre a bancada da cozinha e o mar.",
);
const view0305 = generated(
  "/images/projetos/casa-sombra-de-mare/03.05.webp",
  "Quatro venezianas à esquerda da varanda aberta para o mar à direita.",
);
const view0306 = generated(
  "/images/projetos/casa-sombra-de-mare/03.06.webp",
  "Duas cadeiras de palha voltadas para o mar projetam sombras sobre o piso de pedra.",
);
export const coast = {
  cover: view0301,
  gallery: [view0302, view0303, view0304, view0305, view0306],
  sharingImage: generated(
    "/images/projetos/casa-sombra-de-mare/social-03.01.jpg",
    "Visualização conceitual da Casa Sombra de Maré. O piso de pedra e o forro de madeira enquadram o mar.",
    true,
  ),
};

const view0401 = generated(
  "/images/projetos/casa-entre-dois-terreiros/04.01.webp",
  "Três volumes de concreto avermelhado, com telhados de duas águas, se abrem para o campo.",
);
const view0402 = generated(
  "/images/projetos/casa-entre-dois-terreiros/04.02.webp",
  "Dois cavaletes de madeira no saibro diante das portas abertas do ateliê.",
);
const view0404 = generated(
  "/images/projetos/casa-entre-dois-terreiros/04.04.webp",
  "Uma árvore sombreia a mesa com quatro cadeiras no gramado entre a cozinha e os quartos.",
);
const view0403 = generated(
  "/images/projetos/casa-entre-dois-terreiros/04.03.webp",
  "A galeria coberta liga as portas do ateliê, da cozinha e da ala íntima à esquerda.",
);
const view0405 = generated(
  "/images/projetos/casa-entre-dois-terreiros/04.05.webp",
  "O alpendre da sala avança em direção ao vale entre a ala dos quartos e o ateliê.",
);
const view0406 = generated(
  "/images/projetos/casa-entre-dois-terreiros/04.06.webp",
  "Da cama, a janela alta enquadra pastagens e colinas sob o forro inclinado de madeira escura.",
);
export const country = {
  cover: view0401,
  gallery: [view0402, view0404, view0403, view0405, view0406],
  sharingImage: generated(
    "/images/projetos/casa-entre-dois-terreiros/social-04.01.jpg",
    "Visualização conceitual da Casa entre Dois Terreiros. Três empenas avermelhadas se destacam no horizonte do campo.",
    true,
  ),
};

export const hero = {
  ...view0103,
  text: {
    ...view0103.text,
    alt: "Da entrada, o olhar atravessa a sala até um banco na varanda, diante das copas das árvores.",
  },
};
export const model = generated(
  "/images/estudio/campo-maquete.webp",
  "Maquete da Casa entre Dois Terreiros com três volumes paralelos, dois pátios e o alpendre central voltado para o vale.",
);
export const sharingImage = generated(
  "/images/projetos/casa-na-cota-das-copas/social-01.03.jpg",
  "Visualização conceitual da Casa na Cota das Copas. Um banco de madeira na varanda se destaca contra a mata.",
  true,
);
