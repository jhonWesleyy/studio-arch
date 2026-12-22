import AxeBuilder from "@axe-core/playwright";
import { expect, test, waitForHydration } from "./fixtures/test";

// Acessibilidade no navegador real (IM07-07, IM07-53): o que o jsdom não verifica — contraste
// calculado (regra color-contrast ligada), alvos de 48 px medidos — em tela larga e estreita.

const pages = [
  "/",
  "/projetos/casa-na-cota-das-copas",
  "/projetos/casa-duas-soleiras",
  "/projetos/casa-sombra-de-mare",
  "/projetos/casa-entre-dois-terreiros",
  "/privacidade",
];

const viewports = [
  { name: "larga", width: 1280, height: 720 },
  { name: "estreita", width: 390, height: 844 },
];

for (const viewport of viewports) {
  test.describe(`tela ${viewport.name}`, () => {
    test.use({ viewport: { width: viewport.width, height: viewport.height } });

    for (const path of pages) {
      test(`${path}: axe sem violações e alvos de 48 px`, async ({ page }) => {
        await page.goto(path);
        await waitForHydration(page);
        const results = await new AxeBuilder({ page }).analyze();
        expect(results.violations.map((violation) => violation.id)).toEqual([]);

        // Mede o alvo em repouso para evitar erro de subpixel da translação de entrada.
        await page.locator('[data-hero-enter="link"]').evaluateAll(async (elements) => {
          await Promise.allSettled(
            elements.flatMap((element) => element.getAnimations().map(({ finished }) => finished)),
          );
        });
        // Controles e links fora de texto corrido: altura mínima de 48 px (DS03-02).
        const heights = await page
          .locator('a:visible:not([href="#conteudo"]), button:visible')
          .evaluateAll((elements) =>
            elements.map((element) => ({
              label: element.textContent?.trim() ?? "",
              height: element.getBoundingClientRect().height,
            })),
          );
        expect(heights.length).toBeGreaterThan(0);
        for (const { label, height } of heights) {
          expect(height, `altura de "${label}"`).toBeGreaterThanOrEqual(48);
        }
        // O SkipLink fica oculto (sr-only) até receber foco; medido focado.
        await page.keyboard.press("Tab");
        const skip = page.getByRole("link", { name: "Pular para o conteúdo" });
        await expect(skip).toBeFocused();
        expect((await skip.boundingBox())?.height).toBeGreaterThanOrEqual(48);
      });
    }
  });
}

test.describe("menu aberto", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("axe sem violações com o menu aberto", async ({ page }) => {
    await page.goto("/");
    await waitForHydration(page);
    await page.getByRole("button", { name: "Menu" }).click();
    await expect(page.locator("dialog#menu-principal")).toHaveAttribute("open", "");
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations.map((violation) => violation.id)).toEqual([]);
  });
});
