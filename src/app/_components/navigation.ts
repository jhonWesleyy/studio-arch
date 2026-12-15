// Itens da navegação "Principal" e da navegação "Rodapé" (ux-architecture.md §§4, 7.1 e 7.3).
// Âncoras da página principal com caminho absoluto ("/#…"): funcionam de qualquer página e passam
// por next/link, sem recarga (IM07-38; 3D06-09).

export type NavItem = {
  href: string;
  label: string;
};

export const MAIN_NAV: readonly NavItem[] = [
  { href: "/#projetos", label: "Projetos" },
  { href: "/#metodo", label: "Método" },
  { href: "/#estudio", label: "Estúdio" },
  { href: "/#contato", label: "Contato" },
];

/** Destino do "Menu" sem JavaScript: a navegação do rodapé, com as mesmas âncoras (IM07-48). */
export const FOOTER_NAV_ID = "navegacao-rodape";
