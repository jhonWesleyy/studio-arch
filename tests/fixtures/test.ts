import { test as base, expect, type Locator, type Page } from "@playwright/test";

// Fixture comum (D14): todo teste falha se a página registrar erro de console ou exceção não
// tratada (IM07-01, critério 4). Cobre também o erro de hidratação (React o registra no console),
// inclusive o da troca do "Menu" (IM07-48).
export const test = base.extend<{ consoleErrors: string[] }>({
  consoleErrors: [
    async ({ page }, use) => {
      const errors: string[] = [];
      page.on("console", (message) => {
        if (message.type() === "error") errors.push(message.text());
      });
      page.on("pageerror", (error) => errors.push(`pageerror: ${error.message}`));
      await use(errors);
      expect(errors, "erros de console ou exceções na página").toEqual([]);
    },
    { auto: true },
  ],
});

export { expect };

/**
 * Página hidratada: o "Menu" só vira botão depois da montagem (IM07-48). O botão existe em qualquer
 * largura (oculto a partir de breakpoint.md), então serve de sinal sem marca extra no código.
 */
export async function waitForHydration(page: Page) {
  await expect(page.locator('button[aria-controls="menu-principal"]')).toBeAttached();
}

/** Distância entre o topo do elemento e a borda inferior do cabeçalho (≥ 0: não encoberto). */
export async function gapBelowHeader(page: Page, element: Locator): Promise<number> {
  const header = await page.locator("header").boundingBox();
  const box = await element.boundingBox();
  if (header === null || box === null) throw new Error("elemento ou cabeçalho sem caixa");
  return box.y - (header.y + header.height);
}

/**
 * Teclas de navegação por foco (IM07-58). No WebKit do macOS, o Tab sozinho pula os links (a
 * preferência "Tab destaca cada item" do sistema vem desligada); Alt+Tab percorre todos, como no
 * Safari com Option+Tab. Nos outros casos, Tab e Shift+Tab.
 */
export function focusKeys(browserName: string): { next: string; previous: string } {
  const webkitOnMac = browserName === "webkit" && process.platform === "darwin";
  return webkitOnMac
    ? { next: "Alt+Tab", previous: "Alt+Shift+Tab" }
    : { next: "Tab", previous: "Shift+Tab" };
}
