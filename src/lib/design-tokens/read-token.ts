import {
  type BreakpointToken,
  type DesignToken,
  type DurationToken,
  type EaseToken,
  designTokens,
} from "./tokens";

// Leitura das custom properties em tempo de execução. Só no cliente (IM07-31): no servidor não há
// CSS calculado, e a chamada falha com erro explícito em vez de devolver um valor inventado.

export type CubicBezier = readonly [number, number, number, number];

export function readToken(token: DesignToken): string {
  if (typeof window === "undefined" || typeof document === "undefined") {
    throw new Error(
      `lib/design-tokens: "${token}" só pode ser lido no cliente (motion/ e three/ são client-only).`,
    );
  }
  const property = designTokens[token];
  const value = window.getComputedStyle(document.documentElement).getPropertyValue(property).trim();
  if (value === "") {
    throw new Error(`lib/design-tokens: ${property} ("${token}") não tem valor no CSS carregado.`);
  }
  return value;
}

export function parseDurationMs(value: string): number {
  const match = /^(-?\d*\.?\d+)(ms|s)$/.exec(value.trim());
  if (match === null) {
    throw new Error(`lib/design-tokens: duração inválida "${value}".`);
  }
  const amount = Number(match[1]);
  return match[2] === "s" ? amount * 1000 : amount;
}

export function parseCubicBezier(value: string): CubicBezier {
  const match = /^cubic-bezier\(([^)]*)\)$/.exec(value.trim());
  const parts = match?.[1]?.split(",").map((part) => Number(part.trim())) ?? [];
  const [x1, y1, x2, y2] = parts;
  if (
    parts.length !== 4 ||
    x1 === undefined ||
    y1 === undefined ||
    x2 === undefined ||
    y2 === undefined ||
    parts.some(Number.isNaN)
  ) {
    throw new Error(`lib/design-tokens: easing inválido "${value}".`);
  }
  return [x1, y1, x2, y2];
}

/** Duração em milissegundos. Sob reduced motion o CSS já entrega 0 (IM07-29). */
export function readDurationMs(token: DurationToken): number {
  return parseDurationMs(readToken(token));
}

export function readEase(token: EaseToken): CubicBezier {
  return parseCubicBezier(readToken(token));
}

/** Media query "a partir do breakpoint", para matchMedia (por exemplo, o critério da IM07-15). */
export function readBreakpointQuery(token: BreakpointToken): string {
  return `(min-width: ${readToken(token)})`;
}
