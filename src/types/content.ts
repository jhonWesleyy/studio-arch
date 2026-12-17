// Tipos do conteúdo (ux-architecture.md §9). Só os campos usados até o 07.3b; o modelo completo
// entra no 07.4. Todo conteúdo provisório tem `provisorio: true` e marcador visível (IM07-02).

// As dimensões são do arquivo ou, enquanto ele falta, da área reservada (IM07-64, IM07-71).
type Dimensions = { width: number; height: number };

export type ContentImage = Dimensions & {
  src: `/images/${string}`;
  origin: "photograph" | "stock" | "render" | "generated";
  provisorio: boolean;
} & (
    | { decorative: false; text: { alt: string; caption?: string; credit?: string } }
    | { decorative: true; text: { alt: ""; credit?: string } }
  );

export type EditorialImage =
  ContentImage | (Dimensions & { provisorio: true; text: { marker: string } });

/** Escritório (UX §9.1). */
export type Office = {
  provisorio: boolean;
  name: string;
  /** Descritor de atividade, parte do H1 (UX04-09). */
  descriptor: string;
  /** Frase de posicionamento, parágrafo abaixo do H1. */
  positioning: string;
  /** E-mail e WhatsApp (C-08). Até o conteúdo real, só um marcador sem link. */
  contact: string;
  /** Descrição para buscadores da página principal (UX §11.3; C-15). */
  searchDescription: string;
  /** Imagem institucional compartilhada pela principal e por /privacidade (C-15). */
  sharingImage?: ContentImage;
};

/** Projeto (UX §9.3). */
export type Project = {
  provisorio: boolean;
  slug: string;
  title: string;
  summary: string;
  /** Ordem na seleção: sequência da página principal e "próximo projeto". */
  order: number;
  cover: EditorialImage;
  /** Sequência narrativa depois da capa, sem repeti-la. */
  gallery: readonly EditorialImage[];
  /** Recorte social opcional. Na ausência dele, usar a capa aprovada. */
  sharingImage?: ContentImage;
};
