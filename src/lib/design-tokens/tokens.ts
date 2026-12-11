// Mapa da ponte tipada (ADR-015; architecture-base.md §4.5): nome do token da Etapa 02 →
// custom property semântica em src/styles/tokens/semantic.css. Contém só nomes, nunca valores:
// o CSS é a única fonte. Sincronia verificada por tokens.test.ts (IM07-26).
// Escopo: o que motion/ e three/ leem em JavaScript — cores, motion e breakpoints.

export const colorTokens = {
  "color.surface.canvas": "--color-surface-canvas",
  "color.surface.raised": "--color-surface-raised",
  "color.surface.subtle": "--color-surface-subtle",
  "color.surface.inverse": "--color-surface-inverse",
  "color.text.primary": "--color-text-primary",
  "color.text.secondary": "--color-text-secondary",
  "color.text.inverse": "--color-text-inverse",
  "color.border.subtle": "--color-border-subtle",
  "color.border.strong": "--color-border-strong",
  "color.action.primary": "--color-action-primary",
  "color.action.secondary": "--color-action-secondary",
  "color.focus.ring": "--color-focus-ring",
  "color.focus.ring-inverse": "--color-focus-ring-inverse",
  "color.status.success": "--color-status-success",
  "color.status.warning": "--color-status-warning",
  "color.status.danger": "--color-status-danger",
} as const;

export const durationTokens = {
  "motion.duration.instant": "--transition-duration-instant",
  "motion.duration.fast": "--transition-duration-fast",
  "motion.duration.normal": "--transition-duration-normal",
  "motion.duration.slow": "--transition-duration-slow",
  "motion.duration.narrative": "--transition-duration-narrative",
} as const;

export const easeTokens = {
  "motion.ease.standard": "--ease-standard",
  "motion.ease.enter": "--ease-enter",
  "motion.ease.exit": "--ease-exit",
} as const;

export const distanceTokens = {
  "motion.distance.subtle": "--motion-distance-subtle",
} as const;

export const breakpointTokens = {
  "breakpoint.sm": "--breakpoint-sm",
  "breakpoint.md": "--breakpoint-md",
  "breakpoint.lg": "--breakpoint-lg",
  "breakpoint.xl": "--breakpoint-xl",
  "breakpoint.2xl": "--breakpoint-2xl",
} as const;

export const designTokens = {
  ...colorTokens,
  ...durationTokens,
  ...easeTokens,
  ...distanceTokens,
  ...breakpointTokens,
} as const;

export type ColorToken = keyof typeof colorTokens;
export type DurationToken = keyof typeof durationTokens;
export type EaseToken = keyof typeof easeTokens;
export type DistanceToken = keyof typeof distanceTokens;
export type BreakpointToken = keyof typeof breakpointTokens;
export type DesignToken = keyof typeof designTokens;
