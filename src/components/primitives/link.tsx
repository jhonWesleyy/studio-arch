import NextLink from "next/link";
import type { ReactNode } from "react";

import { actionBase, actionVariants } from "./action-styles";

export type LinkAppearance = "inline" | "standalone" | "primary" | "secondary";

export type LinkProps = {
  href: string;
  id?: string;
  appearance?: LinkAppearance;
  transitionTypes?: string[];
  /** Marca o link da página ou da seção atual (navegação, 07.3). */
  "aria-current"?: "page" | "location";
  children: ReactNode;
};

const linkBase = "transition-colors duration-fast ease-standard focus-visible:focus-ring";

const appearances: Record<LinkAppearance, string> = {
  // Sempre sublinhado; hover com sublinhado mais evidente (TC-05). Em superfície inversa,
  // color.text.inverse (color.action.primary reprova sobre ela, §5.2).
  inline: [
    linkBase,
    "rounded-xs text-action-primary underline hover-fine:decoration-emphasis",
    "inverse:text-text-inverse",
  ].join(" "),
  // Contexto (lista, navegação) identifica o link; sublinhado no hover; alvo de 48 px (DS03-02).
  standalone: [
    linkBase,
    "inline-flex min-h-12 items-center rounded-xs text-text-primary hover-fine:underline",
    "inverse:text-text-inverse",
  ].join(" "),
  primary: [actionBase, actionVariants.primary].join(" "),
  secondary: [actionBase, actionVariants.secondary].join(" "),
};

/** Rota interna: começa com uma só barra. "//…" é endereço externo sem protocolo (IM07-38). */
const isInternalRoute = (href: string) => href.startsWith("/") && !href.startsWith("//");

/**
 * Leva a outro recurso ou ponto da página (design-system.md §4.1; IM07-38). Rotas internas usam
 * next/link, navegação no cliente sem recarga (3D06-09); âncoras e externos usam <a>.
 */
export function Link({
  href,
  id,
  appearance = "inline",
  transitionTypes,
  "aria-current": ariaCurrent,
  children,
}: LinkProps) {
  const className = appearances[appearance];
  if (isInternalRoute(href)) {
    return (
      <NextLink
        id={id}
        href={href}
        aria-current={ariaCurrent}
        className={className}
        {...(transitionTypes ? { transitionTypes } : {})}
      >
        {children}
      </NextLink>
    );
  }
  return (
    <a id={id} href={href} aria-current={ariaCurrent} className={className}>
      {children}
    </a>
  );
}
