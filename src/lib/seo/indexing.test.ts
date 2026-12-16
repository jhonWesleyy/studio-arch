import { describe, expect, it } from "vitest";
import { robotsHeaderRules, robotsMetadata, resolveIndexing } from "./indexing";

// Critério único de indexação (IM07-55): os dois casos, indexável e não indexável.
describe("resolveIndexing", () => {
  it.each([
    [false, false, true],
    [true, false, false],
    [false, true, false],
    [true, true, false],
  ])(
    "URL provisória=%s, conteúdo provisório=%s → indexável=%s",
    (provisionalUrl, provisionalContent, indexable) => {
      expect(resolveIndexing({ provisionalUrl, provisionalContent })).toEqual({ indexable });
    },
  );
});

describe("saídas da decisão", () => {
  it("não indexável: meta robots noindex e X-Robots-Tag noindex em todas as rotas", () => {
    const decision = { indexable: false };
    expect(robotsMetadata(decision)).toEqual({ index: false });
    expect(robotsHeaderRules(decision)).toEqual([
      { source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex" }] },
    ]);
  });

  it("indexável: nenhuma meta robots e nenhum cabeçalho X-Robots-Tag", () => {
    const decision = { indexable: true };
    expect(robotsMetadata(decision)).toBeUndefined();
    expect(robotsHeaderRules(decision)).toEqual([]);
  });
});
