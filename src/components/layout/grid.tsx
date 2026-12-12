import type { ReactNode } from "react";

export type GridProps = {
  children: ReactNode;
};

/**
 * Alinha o conteúdo nas colunas responsivas dos tokens (design-system.md §§4.3, 5.4; DS03-04):
 * 4, 8 e 12 colunas, com layout.grid.gap. Sem variantes; os filhos escolhem col-span-*.
 */
export function Grid({ children }: GridProps) {
  return <div className="grid grid-columns-layout gap-grid-gap">{children}</div>;
}
