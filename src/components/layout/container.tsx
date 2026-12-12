import type { ReactNode } from "react";

export type ContainerWidth = "content" | "reading";

export type ContainerProps = {
  /** content = layout.content-max; reading = layout.reading-max (design-system.md §§4.3, 5.4). */
  width?: ContainerWidth;
  children: ReactNode;
};

const widths: Record<ContainerWidth, string> = {
  content: "max-w-content-max",
  reading: "max-w-reading-max",
};

/** Limita a largura e aplica o gutter da página (layout.page-gutter). */
export function Container({ width = "content", children }: ContainerProps) {
  return (
    <div className={["mx-auto w-full px-page-gutter", widths[width]].join(" ")}>{children}</div>
  );
}
