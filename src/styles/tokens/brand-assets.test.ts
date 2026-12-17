import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

import { describe, expect, it } from "vitest";

// SVGs da marca (IM07-60): única exceção à proibição de cor literal da IM07-27. Este teste limita a
// exceção: as cópias são idênticas aos arquivos aprovados, as cores são só as dos primitivos
// aprovados para a marca (lidas de primitive.css, sem hexadecimal aqui) e a argila (earth.700)
// nunca aparece nas versões inversas. Também confere a exclusão do favicon da detecção de classes
// do Tailwind (complemento da IM07-60). Fica em src/styles/tokens/ porque lê os primitivos pelo nome,
// o que a regra arch/no-primitive-tokens só permite aqui (IM07-27).

const root = fileURLToPath(new URL("../../../", import.meta.url));
const read = (path: string) => readFileSync(root + path, "utf8");

const SOURCE = "docs/deliverables/stage-07-implementation/marca/";
const PUBLIC = "public/brand/";
const FAVICON = "src/app/icon.svg";

const versions = ["principal", "secundaria", "simbolo"] as const;
const files = versions.flatMap((version) => [
  { name: `studio-arch-${version}.svg`, inverse: false },
  { name: `studio-arch-${version}-inverso.svg`, inverse: true },
]);

/** Valor de um primitivo de cor em primitive.css, em minúsculas. */
function primitive(name: string): string {
  const match = new RegExp(`--primitive-color-${name}:\\s*([^;]+);`).exec(
    read("src/styles/tokens/primitive.css"),
  );
  if (match?.[1] === undefined) throw new Error(`primitivo ${name} não encontrado`);
  return match[1].trim().toLowerCase();
}

const EARTH_700 = primitive("earth-700");
const ALLOWED = new Set([
  primitive("neutral-900"),
  primitive("neutral-600"),
  primitive("neutral-400"),
  primitive("neutral-50"),
  EARTH_700,
]);

/** Cores literais do SVG: hexadecimais e valores de atributos e propriedades de cor. */
function colors(svg: string): string[] {
  const found = new Set<string>();
  for (const match of svg.matchAll(/#[0-9a-f]{3,8}\b/gi)) found.add(match[0].toLowerCase());
  for (const match of svg.matchAll(
    /\b(?:fill|stroke|stop-color|flood-color|lighting-color|color)\s*[=:]\s*"?([^";\s>]+)/gi,
  )) {
    found.add((match[1] ?? "").toLowerCase());
  }
  found.delete("none");
  return [...found];
}

describe("SVGs da marca (IM07-60)", () => {
  it("os primitivos da marca existem em primitive.css e são hexadecimais", () => {
    for (const value of ALLOWED) expect(value).toMatch(/^#[0-9a-f]{6}$/);
    expect(ALLOWED.size).toBe(5);
  });

  it.each(files)("$name: cópia idêntica ao arquivo aprovado", ({ name }) => {
    expect(read(PUBLIC + name)).toBe(read(SOURCE + name));
  });

  it("favicon: cópia idêntica do símbolo claro", () => {
    expect(read(FAVICON)).toBe(read(`${SOURCE}studio-arch-simbolo.svg`));
  });

  it.each(files)("$name: só cores dos primitivos aprovados", ({ name, inverse }) => {
    const found = colors(read(PUBLIC + name));
    expect(found.length).toBeGreaterThan(0);
    expect(found.filter((color) => !ALLOWED.has(color))).toEqual([]);
    if (inverse) expect(found).not.toContain(EARTH_700);
  });

  it("nenhuma cor em função (rgb, hsl, oklch…) nem currentColor", () => {
    for (const { name } of files) {
      expect(read(PUBLIC + name)).not.toMatch(
        /\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\(|currentcolor/i,
      );
    }
  });

  it.each(files)("$name: role=img, aria-label e <title> com o nome", ({ name }) => {
    const svg = read(PUBLIC + name);
    expect(svg).toContain('role="img"');
    expect(svg).toContain('aria-label="Studio Arch"');
    expect(svg).toContain("<title>Studio Arch</title>");
    expect(svg).not.toMatch(/<script|<text\b|<foreignObject|href="https?:/i);
  });

  it("o favicon fica fora da detecção de classes do Tailwind (globals.css)", () => {
    expect(read("src/app/globals.css")).toMatch(/^@source not "\.\/icon\.svg";$/m);
  });
});
