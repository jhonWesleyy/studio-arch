"use client";

// Exceção ao Server First (IM07-46, item d): lê o estado do provider de motion/ (contexto, só no
// cliente) e o aplica à moldura do cabeçalho. O conteúdo do cabeçalho é Server e entra como
// children.

import type { ReactNode } from "react";
import { useHeaderState } from "@/motion/providers/header-state-provider";

export type HeaderFrameProps = {
  children: ReactNode;
};

/**
 * Cabeçalho persistente (UX §7.1; motion-architecture.md §5; IM07-49). Altura constante h-20
 * (space.20 = 5rem: controles de 48 px + py-4), sincronizada com o scroll-padding-top do html em
 * globals.css. "Discreto" só troca a cor do divisor inferior, que existe nos dois estados; no topo
 * tem a cor da própria superfície (invisível, sem cor literal): sem mudança de altura nem
 * deslocamento. Superfície opaca nos dois estados.
 */
export function HeaderFrame({ children }: HeaderFrameProps) {
  const state = useHeaderState();
  return (
    <header
      data-header-state={state}
      data-discreto={state === "discreto" ? "" : undefined}
      className={[
        "sticky top-0 z-header h-20 bg-surface-canvas",
        "border-b-default border-solid border-surface-canvas data-discreto:border-border-subtle",
        "transition-colors duration-fast ease-standard",
      ].join(" ")}
    >
      {children}
    </header>
  );
}
