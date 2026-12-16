import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { parsePublicEnv } from "./public-env-schema";

// Arquivos .env versionados (IM07-56): só variáveis públicas NEXT_PUBLIC_*, nunca segredos. A lista
// vem do Git (rastreados ou não ignorados), para cobrir qualquer .env* que possa ser versionado.
const versioned = execFileSync(
  "git",
  ["ls-files", "--cached", "--others", "--exclude-standard", "--", ".env*"],
  { encoding: "utf8" },
)
  .split("\n")
  .filter((name) => name !== "");

function keysOf(file: string): Map<string, string> {
  const entries = readFileSync(file, "utf8")
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line !== "" && !line.startsWith("#"))
    .map((line) => {
      const separator = line.indexOf("=");
      return [
        line.slice(0, separator).replace(/^export\s+/, ""),
        line.slice(separator + 1),
      ] as const;
    });
  return new Map(entries);
}

describe("arquivos .env versionados", () => {
  it("são exatamente .env.development e .env.production (e o exemplo, se houver)", () => {
    const allowed = [".env.development", ".env.example", ".env.production"];
    expect(versioned.every((name) => allowed.includes(name))).toBe(true);
    expect(versioned).toEqual(expect.arrayContaining([".env.development", ".env.production"]));
  });

  it.each(versioned)("%s só tem chaves NEXT_PUBLIC_*", (file) => {
    const keys = [...keysOf(file).keys()];
    expect(keys.length).toBeGreaterThan(0);
    for (const key of keys) expect(key).toMatch(/^NEXT_PUBLIC_[A-Z0-9_]+$/);
  });

  it("os dois definem uma NEXT_PUBLIC_SITE_URL válida; a de produção é provisória", () => {
    const development = keysOf(".env.development").get("NEXT_PUBLIC_SITE_URL");
    const production = keysOf(".env.production").get("NEXT_PUBLIC_SITE_URL");
    expect(parsePublicEnv({ NEXT_PUBLIC_SITE_URL: development }).siteUrl).toBe(
      "http://localhost:3000",
    );
    expect(parsePublicEnv({ NEXT_PUBLIC_SITE_URL: production }).siteUrl).toBe(
      "https://studio-arch.invalid",
    );
  });
});
