import { expect, gapBelowHeader, test, waitForHydration } from "./fixtures/test";

// Cabeçalho persistente, foco e SkipLink (UX §§7.1, 7.4 e 11.6; motion-architecture.md §5;
// WCAG 2.4.1 e 2.4.11; IM07-49, IM07-50).

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await waitForHydration(page);
});

test("o primeiro Tab foca o SkipLink e ativá-lo leva o foco a main#conteudo", async ({ page }) => {
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Pular para o conteúdo" });
  await expect(skip).toBeFocused();
  await expect(skip).toBeVisible();
  await page.keyboard.press("Enter");
  await expect(page.locator("main#conteudo")).toBeFocused();
});

test("altura constante de 80 px (h-20) nos dois estados", async ({ page }) => {
  const header = page.locator("header");
  expect((await header.boundingBox())?.height).toBe(80);
  await page.mouse.wheel(0, 600);
  await expect(header).toHaveAttribute("data-header-state", "discreto");
  expect((await header.boundingBox())?.height).toBe(80);
});

test("estado topo → discreto → topo pela rolagem (provider com IntersectionObserver)", async ({
  page,
}) => {
  const header = page.locator("header");
  await expect(header).toHaveAttribute("data-header-state", "topo");
  await page.evaluate(() => window.scrollTo(0, 400));
  await expect(header).toHaveAttribute("data-header-state", "discreto");
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(header).toHaveAttribute("data-header-state", "topo");
});

test("transição do cabeçalho: duração do token, 0 ms sob reduced motion", async ({ page }) => {
  const duration = () =>
    page.locator("header").evaluate((header) => getComputedStyle(header).transitionDuration);
  expect(await duration()).not.toBe("0s");
  await page.emulateMedia({ reducedMotion: "reduce" });
  expect(await duration()).toBe("0s");
});

test("foco por Tab nunca fica sob o cabeçalho e tem anel visível", async ({ page }) => {
  // Percorre todos os elementos focáveis visíveis, do SkipLink ao último link do rodapé.
  const total = await page.locator("a:visible, button:visible").count();
  expect(total).toBeGreaterThan(0);
  for (let step = 0; step < total; step += 1) {
    await page.keyboard.press("Tab");
    const focused = page.locator(":focus");
    await expect(focused, `Tab ${step + 1} com foco na página`).toHaveCount(1);
    const info = await focused.evaluate((element) => ({
      inHeader: element.closest("header") !== null,
      isSkipLink: element.getAttribute("href") === "#conteudo",
      outlineStyle: getComputedStyle(element).outlineStyle,
      outlineWidth: getComputedStyle(element).outlineWidth,
      label: element.textContent ?? "",
    }));
    expect(info.outlineStyle, `anel de foco em "${info.label}"`).toBe("solid");
    expect(info.outlineWidth, `largura do anel em "${info.label}"`).toBe("2px");
    if (!info.inHeader && !info.isSkipLink) {
      expect(
        await gapBelowHeader(page, focused),
        `"${info.label}" abaixo do cabeçalho`,
      ).toBeGreaterThanOrEqual(0);
    }
  }
});

for (const viewport of [
  { name: "larga", width: 1280, height: 720, selector: "header nav a" },
  { name: "estreita", width: 390, height: 844, selector: 'button[aria-controls="menu-principal"]' },
]) {
  test(`tela ${viewport.name}: foco no cabeçalho e no SkipLink com a página rolada não a rola`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    await waitForHydration(page);
    for (const selector of [viewport.selector, "header a", 'a[href="#conteudo"]']) {
      await page.evaluate(() => window.scrollTo(0, 600));
      await page.locator(selector).first().focus();
      expect(await page.evaluate(() => window.scrollY), `foco em ${selector}`).toBe(600);
    }
  });
}
