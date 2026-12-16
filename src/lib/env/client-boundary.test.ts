import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

// O Zod e o módulo de ambiente rodam só no build e no servidor (IM07-56, acréscimo do usuário):
// nenhum Client Component os importa. Complemento: tests/bundle-cliente.spec.ts procura o Zod no
// bundle do cliente gerado pelo build.
function sourceFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return sourceFiles(path);
    return /\.tsx?$/.test(entry.name) && !/\.test\.tsx?$/.test(entry.name) ? [path] : [];
  });
}

const clientFiles = sourceFiles("src").filter((file) =>
  /^\s*["']use client["']/.test(readFileSync(file, "utf8")),
);

describe("fronteira do ambiente com o cliente", () => {
  it("há Client Components para conferir", () => {
    expect(clientFiles.length).toBeGreaterThan(0);
  });

  it.each(clientFiles)("%s não importa zod nem lib/env nem _seo", (file) => {
    const source = readFileSync(file, "utf8");
    expect(source).not.toMatch(/from\s+["']zod["']/);
    expect(source).not.toMatch(/lib\/env\//);
    expect(source).not.toMatch(/_seo\//);
  });
});
