// Tipos do conteúdo (ux-architecture.md §9). Só os campos usados até o 07.3; o modelo completo
// entra no 07.4. Todo conteúdo provisório tem `provisorio: true` e marcador visível (IM07-02).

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
};

/** Projeto (UX §9.3). */
export type Project = {
  provisorio: boolean;
  slug: string;
  title: string;
  summary: string;
  /** Ordem na seleção: sequência da página principal e "próximo projeto". */
  order: number;
};
