// Aparência das ações (design-system.md §§5.1, 5.2 e 6; IM07-36, IM07-40). Mapa de classes fixas,
// compartilhado por Button e por Link com aparência de botão: um só lugar para cada estilo.

export type ActionVariant = "primary" | "secondary" | "quiet";

/**
 * Base comum: alvo de 48 px (space.12, DS03-02), rótulo em type.body.md, radius.sm, padding
 * horizontal space.6 e gap space.2 (IM07-36), transição de cor com motion.duration.fast e
 * motion.ease.standard (instant no active), anel de foco por outline.
 */
export const actionBase = [
  "inline-flex min-h-12 items-center justify-center gap-2 px-6",
  "rounded-sm font-sans text-body-md",
  "transition-colors duration-fast ease-standard press:duration-instant",
  "focus-visible:focus-ring",
].join(" ");

/**
 * Variantes. Em superfície inversa, texto e borda em color.text.inverse e hover do secondary por
 * sublinhado (IM07-36); primary não é suportado em superfície inversa (IM07-34).
 */
export const actionVariants: Record<ActionVariant, string> = {
  primary: [
    "bg-action-primary text-text-inverse",
    "hover-fine:bg-surface-inverse press:bg-surface-inverse",
  ].join(" "),
  secondary: [
    "border-default border-solid border-border-strong text-text-primary",
    "hover-fine:border-action-primary hover-fine:text-action-primary",
    "press:border-action-primary press:text-action-primary",
    "inverse:border-text-inverse inverse:text-text-inverse",
    "inverse:hover-fine:border-text-inverse inverse:hover-fine:text-text-inverse",
    "inverse:hover-fine:underline",
    "inverse:press:border-text-inverse inverse:press:text-text-inverse inverse:press:underline",
  ].join(" "),
  quiet: [
    "text-text-primary hover-fine:underline press:underline",
    "inverse:text-text-inverse",
  ].join(" "),
};

/** Desabilitado e ocupado (§6): fundo color.surface.subtle, texto color.text.secondary. */
export const actionInactive = [
  "disabled:cursor-not-allowed disabled:bg-surface-subtle disabled:text-text-secondary",
  "aria-disabled:cursor-not-allowed aria-disabled:bg-surface-subtle",
  "aria-disabled:text-text-secondary",
  "inverse:disabled:text-text-secondary inverse:aria-disabled:text-text-secondary",
].join(" ");
