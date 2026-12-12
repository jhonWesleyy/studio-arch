import type { ReactNode } from "react";

export type SkipLinkProps = {
  children?: ReactNode;
};

/** Destino do atalho: início de <main> em todas as páginas (ux-architecture.md §7.4). */
export const SKIP_LINK_TARGET_ID = "conteudo";

/**
 * Atalho "Pular para o conteúdo" (WCAG 2.4.1; design-system.md §§4.1, 5.4 e 17). Primeiro elemento
 * focável da página, montado por app/ (07.3). Oculto até receber foco; então visível na camada
 * z.system, sobre color.surface.canvas.
 */
export function SkipLink({ children = "Pular para o conteúdo" }: SkipLinkProps) {
  return (
    <a
      href={`#${SKIP_LINK_TARGET_ID}`}
      className={[
        "sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-system",
        "focus:inline-flex focus:min-h-12 focus:items-center focus:px-6",
        "rounded-sm border-default border-solid border-border-strong",
        "bg-surface-canvas font-sans text-body-md text-text-primary underline",
        "focus-visible:focus-ring",
      ].join(" ")}
    >
      {children}
    </a>
  );
}
