import { expect, test, waitForHydration } from "./fixtures/test";

// Trava da rolagem com o menu aberto (UX §7.2; IM07-48), sem deslocamento lateral. O headless
// esconde as barras e o macOS as sobrepõe (largura 0): aqui a barra é clássica, com 16 px, como no
// Windows ou com "mostrar barras sempre", para a medida de deslocamento valer.
test.use({
  viewport: { width: 390, height: 844 },
  launchOptions: { ignoreDefaultArgs: ["--hide-scrollbars"] },
});

test("rolagem travada com o menu aberto, sem deslocamento lateral", async ({ page }) => {
  await page.goto("/");
  await waitForHydration(page);
  await page.addStyleTag({ content: "::-webkit-scrollbar { width: 16px; }" });
  const usableWidth = () =>
    page.evaluate(
      () =>
        new Promise<number>((resolve) =>
          requestAnimationFrame(() =>
            requestAnimationFrame(() => resolve(document.documentElement.clientWidth)),
          ),
        ),
    );
  const widthBefore = await usableWidth();
  expect(widthBefore, "barra clássica ocupando espaço").toBeLessThan(390);

  await page.evaluate(() => window.scrollTo(0, 200));
  await page.getByRole("button", { name: "Menu" }).click();
  await expect(page.locator("dialog#menu-principal")).toHaveAttribute("open", "");
  expect(await usableWidth(), "largura útil com o menu aberto").toBe(widthBefore);

  // A roda do mouse sobre o menu não rola a página de trás.
  await page.mouse.move(195, 600);
  await page.mouse.wheel(0, 800);
  await expect.poll(() => page.evaluate(() => window.scrollY), { timeout: 1000 }).toBe(200);
  await page.waitForTimeout(300);
  expect(await page.evaluate(() => window.scrollY)).toBe(200);
});
