import { readFileSync } from "node:fs";

// Leitura mínima dos arquivos de tokens para os testes: declarações de custom properties,
// separadas por bloco (@theme, :root, @media de reduced motion), e resolução de var().

export type Block = "theme" | "root" | "reduced-motion";

export type Declaration = {
  readonly file: string;
  readonly block: Block;
  readonly name: string;
  readonly value: string;
};

const tokensDir = new URL("../", import.meta.url);

export function readTokenFile(file: string): string {
  return readFileSync(new URL(file, tokensDir), "utf8");
}

function stripComments(css: string): string {
  return css.replace(/\/\*[\s\S]*?\*\//g, "");
}

/** Corpo de cada bloco de nível superior: `@theme …{}`, `:root {}` e `@media …{ :root {} }`. */
function topLevelBlocks(css: string): { header: string; body: string }[] {
  const blocks: { header: string; body: string }[] = [];
  let depth = 0;
  let start = 0;
  let headerStart = 0;
  for (let index = 0; index < css.length; index += 1) {
    const char = css[index];
    if (char === "{") {
      if (depth === 0) {
        start = index + 1;
        blocks.push({ header: css.slice(headerStart, index).trim(), body: "" });
      }
      depth += 1;
    } else if (char === "}") {
      depth -= 1;
      if (depth === 0) {
        const last = blocks.at(-1);
        if (last !== undefined) last.body = css.slice(start, index);
        headerStart = index + 1;
      }
    } else if (char === ";" && depth === 0) {
      headerStart = index + 1;
    }
  }
  return blocks;
}

function blockKind(header: string): Block {
  if (header.startsWith("@theme")) return "theme";
  if (header === ":root") return "root";
  if (header === "@media (prefers-reduced-motion: reduce)") return "reduced-motion";
  throw new Error(`Bloco inesperado nos tokens: "${header}"`);
}

export function readDeclarations(file: string): Declaration[] {
  const css = stripComments(readTokenFile(file));
  return topLevelBlocks(css).flatMap(({ header, body }) => {
    const block = blockKind(header);
    const inner = block === "reduced-motion" ? body.replace(/^\s*:root\s*\{|\}\s*$/g, "") : body;
    return [...inner.matchAll(/(--[\w*-]+)\s*:\s*([^;]+);/g)].map((match) => ({
      file,
      block,
      name: match[1] ?? "",
      value: (match[2] ?? "").trim().replace(/\s+/g, " "),
    }));
  });
}

export function readMediaHeaders(file: string): string[] {
  return topLevelBlocks(stripComments(readTokenFile(file)))
    .map(({ header }) => header)
    .filter((header) => header.startsWith("@media"));
}

/** Valores resolvidos fora de reduced motion. var() sem definição no CSS fica como está. */
export function createResolver(declarations: readonly Declaration[]) {
  const values = new Map<string, string>();
  for (const declaration of declarations) {
    if (declaration.block !== "reduced-motion") values.set(declaration.name, declaration.value);
  }
  const resolve = (value: string, seen: ReadonlySet<string> = new Set()): string =>
    value.replace(/var\((--[\w-]+)\)/g, (whole, name: string) => {
      const next = values.get(name);
      if (next === undefined) return whole;
      if (seen.has(name)) throw new Error(`Referência circular em ${name}`);
      return resolve(next, new Set([...seen, name]));
    });
  return {
    values,
    resolve,
    resolveName: (name: string): string => {
      const value = values.get(name);
      if (value === undefined) throw new Error(`${name} não está declarado`);
      return resolve(value, new Set([name]));
    },
  };
}
