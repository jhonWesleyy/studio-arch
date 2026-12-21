import { describe, expect, it } from "vitest";
import { clientKey, createRequestLimiter, minimumFillTimeMs, waitedLongEnough } from "./protection";

describe("proteção da demonstração", () => {
  it("exige o intervalo mínimo a partir do horário gerado pelo servidor", () => {
    expect(waitedLongEnough(100, 100 + minimumFillTimeMs - 1)).toBe(false);
    expect(waitedLongEnough(100, 100 + minimumFillTimeMs)).toBe(true);
    expect(waitedLongEnough(200, 100)).toBe(false);
    expect(waitedLongEnough(NaN, 100)).toBe(false);
  });

  it("usa o IP validado da Vercel ou um contador compartilhado", () => {
    expect(clientKey(true, "2001:db8::1")).toBe("2001:db8::1");
    expect(clientKey(true, "203.0.113.5")).toBe("203.0.113.5");
    expect(clientKey(false, "203.0.113.5")).toBe(clientKey(false, null));
    expect(clientKey(true, "203.0.113.5, 203.0.113.6")).toBe(clientKey(true, null));
  });

  it("limita cada origem por um minuto e libera após a janela", () => {
    const allow = createRequestLimiter();
    for (let n = 0; n < 12; n++) expect(allow("a", 1000)).toBe(true);
    expect(allow("a", 60_999)).toBe(false);
    expect(allow("b", 60_999)).toBe(true);
    expect(allow("a", 61_000)).toBe(true);
  });

  it("limita o tamanho da memória sem apagar entradas ativas", () => {
    const allow = createRequestLimiter();
    for (let n = 0; n < 2048; n++) expect(allow(String(n), 0)).toBe(true);
    expect(allow("extra", 0)).toBe(false);
    expect(allow("extra", 60_000)).toBe(true);
  });
});
