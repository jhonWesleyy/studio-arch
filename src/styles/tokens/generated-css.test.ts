import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

import tailwindcss from "@tailwindcss/postcss";
import postcss, { type Root } from "postcss";
import { beforeAll, describe, expect, it } from "vitest";

// Verifica o CSS que o build gera, não só o código-fonte (a regra de lint IM07-27 lê o código e
// não vê classes que o Tailwind extrai de outros arquivos). Compila src/app/globals.css com o
// mesmo plugin PostCSS e a mesma base (raiz do projeto) que o next build usa.
// Defeito que motivou o teste: implementation-plan.md, seção 8 (07.2).

const root = fileURLToPath(new URL("../../../", import.meta.url));
const entry = fileURLToPath(new URL("../../app/globals.css", import.meta.url));

let css = "";
let ast: Root;

beforeAll(async () => {
  const result = await postcss([tailwindcss({ base: root, optimize: false })]).process(
    readFileSync(entry, "utf8"),
    { from: entry },
  );
  css = result.css;
  ast = result.root;
}, 60_000);

/** Seletores de classe do CSS gerado, sem a barra de escape do CSS. */
function classNames(text: string): string[] {
  const names = new Set<string>();
  for (const match of text.matchAll(/\.((?:\\.|[\w-])+)/g)) {
    names.add((match[1] ?? "").replace(/\\(.)/g, "$1"));
  }
  return [...names];
}

const COLOR_LITERAL = /#[0-9a-f]{3,8}\b|\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\(/i;

describe("CSS gerado: só tokens (ADR-015; IM07-27)", () => {
  it("contém as classes dos componentes (a extração funciona)", () => {
    const names = classNames(css);
    for (const name of ["min-h-12", "focus-visible:focus-ring", "grid-columns-layout"]) {
      expect(names).toContain(name);
    }
  });

  it("nenhuma classe com valor arbitrário ([…] ou (…))", () => {
    expect(classNames(css).filter((name) => /[[\]()]/.test(name))).toEqual([]);
  });

  it("nenhuma classe com fração ou modificador /N", () => {
    expect(classNames(css).filter((name) => name.includes("/"))).toEqual([]);
  });

  it("nenhuma cor literal fora dos primitivos", () => {
    // Declarações reais (árvore do PostCSS), não condições de @supports ou @media.
    const offending: string[] = [];
    ast.walkDecls((declaration) => {
      if (!declaration.prop.startsWith("--primitive-") && COLOR_LITERAL.test(declaration.value)) {
        offending.push(`${declaration.prop}: ${declaration.value}`);
      }
    });
    expect(offending).toEqual([]);
  });
});
