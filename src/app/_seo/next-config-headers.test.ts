import { afterEach, describe, expect, it, vi } from "vitest";

// O next.config.ts usa a decisão de site-indexing.ts no headers() (IM07-55): com o site não
// indexável envia X-Robots-Tag: noindex; com o site indexável não envia o cabeçalho (acréscimo do
// usuário). A decisão é substituída aqui; o caso real (provisório) é conferido no Playwright.
afterEach(() => {
  vi.resetModules();
  vi.doUnmock("./site-indexing");
});

async function headersWith(indexable: boolean) {
  vi.doMock("./site-indexing", () => ({ siteIndexing: { indexable } }));
  const { default: nextConfig } = await import("../../../next.config");
  return nextConfig.headers?.();
}

describe("next.config.ts headers()", () => {
  it("não indexável: X-Robots-Tag noindex em todas as rotas", async () => {
    expect(await headersWith(false)).toEqual([
      { source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex" }] },
    ]);
  });

  it("indexável: nenhuma regra, portanto nenhum X-Robots-Tag", async () => {
    expect(await headersWith(true)).toEqual([]);
  });
});
