import type { Locator, Page } from "@playwright/test";
import { expect, focusKeys, gapBelowHeader, test, waitForHydration } from "./fixtures/test";

// Cabeçalho persistente, foco e SkipLink (UX §§7.1, 7.4 e 11.6; motion-architecture.md §5;
// WCAG 2.4.1 e 2.4.11; IM07-49, IM07-50). Roda no Chromium e no WebKit (IM07-58), nas duas larguras
// onde o foco por teclado importa: o desconto do cabeçalho por scroll-padding-top não tem garantia
// documentada no Safari, então é comprovado aqui no motor dele.

const viewports = [
  { name: "larga", width: 1280, height: 720, headerControl: "header nav a" },
  {
    name: "estreita",
    width: 390,
    height: 844,
    headerControl: 'button[aria-controls="menu-principal"]',
  },
] as const;

/** Confere o elemento focado: anel visível e, fora do cabeçalho e do SkipLink, não encoberto. */
async function expectFocusVisibleBelowHeader(page: Page, focused: Locator, where: string) {
  const info = await focused.evaluate((element) => ({
    inHeader: element.closest("header") !== null,
    isSkipLink: element.getAttribute("href") === "#conteudo",
    outlineStyle: getComputedStyle(element).outlineStyle,
    outlineWidth: getComputedStyle(element).outlineWidth,
    label: element.textContent ?? "",
  }));
  expect(info.outlineStyle, `${where}: anel de foco em "${info.label}"`).toBe("solid");
  expect(info.outlineWidth, `${where}: largura do anel em "${info.label}"`).toBe("2px");
  if (!info.inHeader && !info.isSkipLink) {
    expect(
      await gapBelowHeader(page, focused),
      `${where}: "${info.label}" abaixo do cabeçalho`,
    ).toBeGreaterThanOrEqual(0);
  }
}

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await waitForHydration(page);
});

test("altura constante de 80 px (h-20) nos dois estados", async ({ page }) => {
  const header = page.locator("header");
  expect((await header.boundingBox())?.height).toBe(80);
  // A roda só rola com o ponteiro sobre a página: no WebKit ele começa fora dela (IM07-58).
  await page.mouse.move(100, 400);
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

for (const viewport of viewports) {
  test.describe(`tela ${viewport.name}`, () => {
    test.use({ viewport: { width: viewport.width, height: viewport.height } });

    test("o primeiro Tab foca o SkipLink e ativá-lo leva o foco a main#conteudo", async ({
      page,
      browserName,
    }) => {
      await page.keyboard.press(focusKeys(browserName).next);
      const skip = page.getByRole("link", { name: "Pular para o conteúdo" });
      await expect(skip).toBeFocused();
      await expect(skip).toBeVisible();
      await page.keyboard.press("Enter");
      await expect(page.locator("main#conteudo")).toBeFocused();
    });

    test("foco por Tab, descendo a página, nunca fica sob o cabeçalho e tem anel visível", async ({
      page,
      browserName,
    }) => {
      // Do SkipLink ao último link do rodapé.
      const candidates = page.locator(
        "a:visible, button:visible, input:visible, select:visible, textarea:visible",
      );
      const last = page.locator("footer a:visible").last();
      const total = await candidates.count();
      for (let step = 1; step <= total; step += 1) {
        await page.keyboard.press(focusKeys(browserName).next);
        const focused = page.locator(":focus");
        await expect(focused, `Tab ${step} com foco na página`).toHaveCount(1);
        await expectFocusVisibleBelowHeader(page, focused, `Tab ${step}`);
        if (await last.evaluate((element) => element === document.activeElement)) break;
      }
      await expect(last).toBeFocused();
    });

    test("foco por Shift+Tab, subindo a página, nunca fica sob o cabeçalho", async ({
      page,
      browserName,
    }) => {
      // Do último link do rodapé (página rolada até o fim) de volta ao SkipLink. Ao subir, o
      // navegador revela cada elemento no topo da janela, onde fica o cabeçalho: é o caso que
      // depende do scroll-padding-top.
      const candidates = page.locator(
        "a:visible, button:visible, input:visible, select:visible, textarea:visible",
      );
      const skip = page.getByRole("link", { name: "Pular para o conteúdo" });
      const total = await candidates.count();
      await page.locator("footer a:visible").last().focus();
      expect(await page.evaluate(() => window.scrollY)).toBeGreaterThan(0);
      for (let step = 1; step < total; step += 1) {
        await page.keyboard.press(focusKeys(browserName).previous);
        const focused = page.locator(":focus");
        await expect(focused, `Shift+Tab ${step} com foco na página`).toHaveCount(1);
        await expectFocusVisibleBelowHeader(page, focused, `Shift+Tab ${step}`);
        if (await skip.evaluate((element) => element === document.activeElement)) break;
      }
      await expect(skip).toBeFocused();
    });

    test("foco no cabeçalho e no SkipLink com a página rolada não a rola", async ({ page }) => {
      for (const selector of [viewport.headerControl, "header a", 'a[href="#conteudo"]']) {
        await page.evaluate(() => window.scrollTo(0, 600));
        await page.locator(selector).first().focus();
        expect(await page.evaluate(() => window.scrollY), `foco em ${selector}`).toBe(600);
      }
    });
  });
}
