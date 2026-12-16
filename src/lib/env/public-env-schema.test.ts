import { describe, expect, it } from "vitest";
import { isProvisionalSiteUrl, parsePublicEnv } from "./public-env-schema";

// Schema do ambiente público (IM07-56). O teste do build que falha está em build-env.test.ts.
describe("parsePublicEnv", () => {
  it.each([
    ["https://studio-arch.invalid", "https://studio-arch.invalid"],
    ["https://studio-arch.invalid/", "https://studio-arch.invalid"],
    ["http://localhost:3000", "http://localhost:3000"],
    ["https://www.exemplo.com.br", "https://www.exemplo.com.br"],
  ])("aceita %s e devolve a origem %s", (value, origin) => {
    expect(parsePublicEnv({ NEXT_PUBLIC_SITE_URL: value })).toEqual({ siteUrl: origin });
  });

  it.each([
    ["ausente", undefined],
    ["vazia", ""],
    ["sem protocolo", "studio-arch.com.br"],
    ["texto", "nada-de-url"],
    ["protocolo não http(s)", "ftp://exemplo.com.br"],
    ["com caminho", "https://exemplo.com.br/site"],
    ["com query", "https://exemplo.com.br/?a=1"],
    ["com fragmento", "https://exemplo.com.br/#topo"],
    ["com credenciais", "https://usuario:senha@exemplo.com.br"],
  ])("rejeita a variável %s, com mensagem que cita a variável", (_case, value) => {
    expect(() => parsePublicEnv({ NEXT_PUBLIC_SITE_URL: value })).toThrow(
      /Ambiente inválido \(IM07-56\):[\s\S]*NEXT_PUBLIC_SITE_URL/,
    );
  });
});

describe("isProvisionalSiteUrl (IM07-05)", () => {
  it("é provisória só com o domínio reservado .invalid", () => {
    expect(isProvisionalSiteUrl("https://studio-arch.invalid")).toBe(true);
    expect(isProvisionalSiteUrl("https://www.exemplo.com.br")).toBe(false);
    expect(isProvisionalSiteUrl("https://invalid.exemplo.com.br")).toBe(false);
  });
});
