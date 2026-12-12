import type { ReactNode } from "react";

export type SectionSurface = "canvas" | "subtle" | "inverse";

export type SectionProps = {
  /** Superfície (design-system.md §§4.3, 5.4); qual seção usa qual é a UX04-11. */
  surface?: SectionSurface;
  /** Destino de âncora (ux-architecture.md §7.4). */
  id?: string;
  /** Região nomeada pelo próprio heading (design-system.md §4.3). */
  "aria-labelledby"?: string;
  children: ReactNode;
};

const surfaces: Record<SectionSurface, string> = {
  canvas: "bg-surface-canvas text-text-primary",
  subtle: "bg-surface-subtle text-text-primary",
  inverse: "bg-surface-inverse text-text-inverse",
};

/**
 * Região estrutural com espaçamento vertical (layout.section-space) e superfície. data-surface
 * aciona a variante inverse dos descendentes (IM07-34). Não cria heading nem presume ordem.
 */
export function Section({
  surface = "canvas",
  id,
  "aria-labelledby": labelledBy,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      data-surface={surface}
      className={["py-section-space", surfaces[surface]].join(" ")}
    >
      {children}
    </section>
  );
}
