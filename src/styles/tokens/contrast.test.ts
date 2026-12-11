import { describe, expect, it } from "vitest";

import { createResolver, readDeclarations } from "./fixtures/css-tokens";

// Contraste WCAG 2.2 calculado a partir do CSS real (cores semânticas resolvidas até o primitivo).
// Pares e razões: design-system.md 1.1, seção 10 (detalha design-tokens.md §5.3), com TC-01.

const { resolveName } = createResolver([
  ...readDeclarations("primitive.css"),
  ...readDeclarations("semantic.css"),
]);

function channel(value: number): number {
  const srgb = value / 255;
  return srgb <= 0.04045 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4;
}

function luminance(hex: string): number {
  const match = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(hex);
  if (match === null) throw new Error(`Cor não é hexadecimal de 6 dígitos: ${hex}`);
  const [r, g, b] = match.slice(1).map((part) => channel(parseInt(part, 16)));
  return 0.2126 * (r ?? 0) + 0.7152 * (g ?? 0) + 0.0722 * (b ?? 0);
}

function contrast(foreground: string, background: string): number {
  const a = luminance(resolveName(`--color-${foreground}`));
  const b = luminance(resolveName(`--color-${background}`));
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

type Pair = readonly [foreground: string, background: string, documented: number, minimum: number];

// Mínimo 4,5 para texto; 3 para foco, bordas de controle e componentes gráficos (WCAG 1.4.11).
const approved: readonly Pair[] = [
  ["text-primary", "surface-canvas", 14.75, 4.5],
  ["text-secondary", "surface-canvas", 5.08, 4.5],
  ["text-secondary", "surface-subtle", 4.65, 4.5],
  ["text-inverse", "action-primary", 6.69, 4.5],
  ["text-inverse", "surface-inverse", 14.75, 4.5],
  ["action-primary", "surface-canvas", 6.69, 4.5],
  ["focus-ring", "surface-canvas", 6.69, 3],
  ["focus-ring", "surface-raised", 7.23, 3],
  ["focus-ring", "surface-subtle", 6.12, 3],
  ["border-strong", "surface-raised", 5.49, 3],
  ["status-danger", "surface-raised", 7.41, 4.5],
  ["status-success", "surface-canvas", 7.09, 4.5],
  ["status-warning", "surface-canvas", 6.39, 4.5],
  ["action-secondary", "surface-canvas", 7.22, 4.5],
  ["focus-ring-inverse", "surface-inverse", 14.75, 3], // TC-01
];

// Pares documentados como reprovados ou sem função de limite: a razão continua abaixo de 3:1.
const rejected: readonly (readonly [string, string, number])[] = [
  ["border-subtle", "surface-raised", 1.45],
  ["focus-ring", "surface-inverse", 2.21],
  ["action-primary", "surface-inverse", 2.21],
  ["action-secondary", "surface-inverse", 2.04],
];

describe("contraste dos pares aprovados", () => {
  it.each(approved)("%s sobre %s: %s:1 (mínimo %s:1)", (fg, bg, documented, minimum) => {
    const ratio = contrast(fg, bg);
    expect(ratio).toBeGreaterThanOrEqual(minimum);
    expect(Math.abs(ratio - documented)).toBeLessThanOrEqual(0.01);
  });
});

describe("pares reprovados continuam proibidos", () => {
  it.each(rejected)("%s sobre %s: %s:1", (fg, bg, documented) => {
    const ratio = contrast(fg, bg);
    expect(ratio).toBeLessThan(3);
    expect(Math.abs(ratio - documented)).toBeLessThanOrEqual(0.01);
  });
});
