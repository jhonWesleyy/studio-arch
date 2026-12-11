import { readFileSync } from "node:fs";

import { describe, expect, it } from "vitest";

import { REDUCED_MOTION_QUERY } from "@/lib/accessibility/reduced-motion";

import {
  breakpointTokens,
  colorTokens,
  designTokens,
  distanceTokens,
  durationTokens,
  easeTokens,
} from "./tokens";

// Sincronia CSS ↔ ponte (ADR-015; IM07-26). Lê o CSS como texto, sem importar src/styles/.

const readCss = (file: string) =>
  readFileSync(new URL(`../../styles/tokens/${file}`, import.meta.url), "utf8").replace(
    /\/\*[\s\S]*?\*\//g,
    "",
  );

const semanticCss = readCss("semantic.css");
const primitiveCss = readCss("primitive.css");
const declaredIn = (css: string) =>
  new Set([...css.matchAll(/(--[\w-]+)\s*:/g)].map((match) => match[1] ?? ""));

const semanticNames = declaredIn(semanticCss);
const primitiveNames = declaredIn(primitiveCss);
const breakpointNames = new Set([...primitiveNames].filter((n) => n.startsWith("--breakpoint-")));
const primitiveOnly = new Set([...primitiveNames].filter((n) => !breakpointNames.has(n)));

describe("ponte de tokens: sincronia com o CSS", () => {
  it.each(Object.entries(designTokens))("%s → %s existe no CSS e é semântico", (_, property) => {
    expect(semanticNames.has(property) || breakpointNames.has(property)).toBe(true);
    expect(primitiveOnly.has(property)).toBe(false);
  });

  it.each([
    ["cores", /^--color-/, colorTokens],
    ["durações", /^--transition-duration-/, durationTokens],
    ["easings", /^--ease-/, easeTokens],
    ["distâncias", /^--motion-distance-/, distanceTokens],
  ] as const)("todos os semânticos de %s do CSS estão na ponte", (_, pattern, tokens) => {
    const inCss = [...semanticNames].filter((name) => pattern.test(name)).sort();
    expect(Object.values(tokens).sort()).toEqual(inCss);
  });

  it("todos os breakpoints do CSS estão na ponte", () => {
    expect(Object.values(breakpointTokens).sort()).toEqual([...breakpointNames].sort());
  });

  it("chave da Etapa 02 → custom property segue a convenção da IM07-21", () => {
    const convention = (key: string) =>
      key
        .replace(/^motion\.duration\./, "transition-duration.")
        .replace(/^motion\.ease\./, "ease.")
        .replaceAll(".", "-");
    for (const [key, property] of Object.entries(designTokens)) {
      expect(property, key).toBe(`--${convention(key)}`);
    }
  });

  it("o CSS usa a mesma media query de reduced motion que lib/accessibility", () => {
    expect(semanticCss).toContain(`@media ${REDUCED_MOTION_QUERY}`);
  });
});
