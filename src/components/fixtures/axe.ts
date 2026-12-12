// Auxiliar só de teste (D14): roda o axe-core no DOM do jsdom e devolve as violações.
// O jsdom não calcula layout nem cor: a regra de contraste fica desligada aqui e é verificada na
// visualização, no Playwright com axe (07.3) e no QA (Etapa 09).
import axe from "axe-core";

export async function axeViolations(container: Element): Promise<string[]> {
  const results = await axe.run(container, {
    rules: { "color-contrast": { enabled: false } },
  });
  return results.violations.map(
    (violation) => `${violation.id}: ${violation.nodes.map((node) => node.html).join(" | ")}`,
  );
}
