import { afterEach, describe, expect, it, vi } from "vitest";

import {
  parseCubicBezier,
  parseDurationMs,
  readBreakpointQuery,
  readDurationMs,
  readEase,
  readToken,
} from "./read-token";

function stubComputedStyle(values: Record<string, string>) {
  const style = { getPropertyValue: (name: string) => values[name] ?? "" };
  vi.stubGlobal("document", { documentElement: {} });
  vi.stubGlobal("window", { getComputedStyle: () => style });
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("ponte de tokens: leitura", () => {
  it("falha no servidor (IM07-31)", () => {
    expect(() => readToken("color.surface.canvas")).toThrow(/só pode ser lido no cliente/);
  });

  it("lê a custom property semântica do elemento raiz", () => {
    stubComputedStyle({ "--color-surface-canvas": " #f7f6f2 " });
    expect(readToken("color.surface.canvas")).toBe("#f7f6f2");
  });

  it("falha se a custom property não tiver valor", () => {
    stubComputedStyle({});
    expect(() => readToken("color.text.primary")).toThrow(/--color-text-primary/);
  });

  it("converte duração, easing e breakpoint", () => {
    stubComputedStyle({
      "--transition-duration-fast": "180ms",
      "--ease-enter": "cubic-bezier(0.16, 1, 0.3, 1)",
      "--breakpoint-lg": "64rem",
    });
    expect(readDurationMs("motion.duration.fast")).toBe(180);
    expect(readEase("motion.ease.enter")).toEqual([0.16, 1, 0.3, 1]);
    expect(readBreakpointQuery("breakpoint.lg")).toBe("(min-width: 64rem)");
  });

  it("sob reduced motion a duração lida é 0", () => {
    stubComputedStyle({ "--transition-duration-narrative": "0ms" });
    expect(readDurationMs("motion.duration.narrative")).toBe(0);
  });

  it("rejeita valores fora do formato", () => {
    expect(parseDurationMs("0.6s")).toBe(600);
    expect(() => parseDurationMs("rápido")).toThrow();
    expect(() => parseCubicBezier("ease-in")).toThrow();
    expect(() => parseCubicBezier("cubic-bezier(0, 1, 2)")).toThrow();
  });
});
