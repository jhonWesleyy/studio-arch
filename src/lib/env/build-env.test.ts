import { spawnSync } from "node:child_process";
import { existsSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

// O build falha sem NEXT_PUBLIC_SITE_URL válida (IM07-56), ao carregar o next.config.ts, antes de
// escrever qualquer coisa em .next/: a impressão digital da pasta (cada caminho, tamanho e data de
// modificação, inclusive das pastas) é a mesma antes e depois. Assim o teste não afeta o build da
// verificação. A variável do processo prevalece sobre o .env.production (conferido em 2026-12-15),
// então "vazia" cobre o caso de falta; "ausente" está no teste do schema.
function fingerprint(dir: string): string {
  if (!existsSync(dir)) return "ausente";
  const walk = (path: string): string[] => {
    const stat = statSync(path);
    const line = `${path} ${stat.size} ${stat.mtimeMs}`;
    if (!stat.isDirectory()) return [line];
    return [line, ...readdirSync(path).flatMap((name) => walk(join(path, name)))];
  };
  return walk(dir).sort().join("\n");
}

describe("pnpm build com NEXT_PUBLIC_SITE_URL inválida", () => {
  it.each([
    ["vazia", ""],
    ["sem protocolo", "arch-studio.com.br"],
    ["com caminho", "https://exemplo.com.br/site"],
  ])(
    "falha com a variável %s antes de escrever em .next/",
    (_case, value) => {
      const before = fingerprint(".next");
      const result = spawnSync("pnpm", ["build"], {
        encoding: "utf8",
        env: { ...process.env, NEXT_PUBLIC_SITE_URL: value },
      });
      const output = `${result.stdout}${result.stderr}`;
      expect(result.status).not.toBe(0);
      expect(output).toContain("Failed to load next.config.ts");
      expect(output).toMatch(/Ambiente inválido \(IM07-56\):[\s\S]*NEXT_PUBLIC_SITE_URL/);
      expect(fingerprint(".next")).toBe(before);
    },
    60_000,
  );
});
