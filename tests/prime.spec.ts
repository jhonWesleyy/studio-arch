import { expect, test } from "./fixtures/test";

test("Prime: abertura ocupa o viewport, preserva conteúdo e respeita redução de movimento", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const stage = page.locator(".prime-hero-stage");
  const heading = page.getByRole("heading", { level: 1 });
  const action = page.getByRole("link", { name: "Ver projetos" });
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    const bounds = await stage.boundingBox();
    expect(bounds?.height, "altura de abertura").toBeGreaterThanOrEqual(844 - 80);
    await expect(heading).toBeVisible();
    await expect(action).toBeVisible();
    const image = stage.locator("img");
    await expect(image).toHaveCSS("animation-name", "none");
    const imageBounds = await image.boundingBox();
    expect(Math.abs((imageBounds?.height ?? 0) - (bounds?.height ?? 0))).toBeLessThan(1);
    expect(await stage.evaluate((element) => element.scrollHeight - element.clientHeight)).toBe(0);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      ),
    ).toBeLessThanOrEqual(0);
  }
  await action.click();
  await expect(page).toHaveURL("/#projetos");
});

test("Prime: manual de conteúdo provisório não aparece no site, sem simular contato real", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator("body")).not.toContainText("[CONTEÚDO: LinkedIn profissional]");
  await expect(page.locator("footer")).not.toContainText("[Nome]");
  await expect(page.getByText(/Utilize dados fictícios/)).toBeVisible();
  await page.goto("/privacidade");
  await expect(page.locator("main")).toContainText("A política de privacidade está em revisão.");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex");
});
