import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "@playwright/test";

// O Zod roda só no build e no servidor (IM07-56, acréscimo do usuário): nenhum marcador dele no
// bundle do cliente (.next/static), gerado pelo mesmo build que o webServer serve. Controle
// positivo: os mesmos marcadores aparecem no bundle do servidor (.next/server), o que prova que a
// busca encontraria o Zod se ele estivesse lá.
// Trechos sem acento: no .js gerado, letras acentuadas podem sair escapadas (\u00e1).
const MARKERS = [
  "ZodError",
  "$ZodType",
  "invalid_format",
  "prettifyError",
  "precisa ser uma URL absoluta",
];

function scripts(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true, recursive: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith(".js"))
    .map((entry) => readFileSync(join(entry.parentPath, entry.name), "utf8"));
}

function markersIn(dir: string): string[] {
  const contents = scripts(dir);
  return MARKERS.filter((marker) => contents.some((content) => content.includes(marker)));
}

test("o bundle do cliente não contém o Zod nem a validação do ambiente", () => {
  expect(scripts(".next/static").length).toBeGreaterThan(0);
  expect(markersIn(".next/static")).toEqual([]);
});

test("controle positivo: o bundle do servidor contém os marcadores", () => {
  expect(markersIn(".next/server")).toEqual(MARKERS);
});
