import { expect, test } from "./fixtures/test";

test("Hero: entrada somente nos elementos secundários", async ({ page }) => {
  await page.goto("/");
  const phrase = page.locator('[data-hero-enter="positioning"]');
  const link = page.locator('[data-hero-enter="link"]');
  await expect(phrase).toHaveCSS("animation-name", "hero-enter-position");
  await expect(link).toHaveCSS("animation-name", "hero-enter-position");
  await expect(page.getByRole("heading", { level: 1 })).toHaveCSS("animation-name", "none");
  for (const target of [phrase, link]) {
    await target.evaluate((element) => {
      for (const animation of element.getAnimations()) {
        animation.pause();
        animation.currentTime = 0;
      }
    });
    await expect(target).toHaveCSS("opacity", "1");
  }
});

test("Hero: frase e link visíveis sem animação em tela pequena", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  for (const target of [
    page.locator('[data-hero-enter="positioning"]'),
    page.locator('[data-hero-enter="link"]'),
  ]) {
    await expect(target).toHaveCSS("animation-name", "none");
    await expect(target).toHaveCSS("opacity", "1");
    await expect(target).toHaveCSS("transform", "none");
  }
});

test("Hero: reduced motion elimina a entrada inclusive durante a visita", async ({ page }) => {
  await page.goto("/");
  await page.emulateMedia({ reducedMotion: "reduce" });
  const phrase = page.locator('[data-hero-enter="positioning"]');
  const link = page.locator('[data-hero-enter="link"]');
  for (const target of [phrase, link]) {
    await expect(target).toHaveCSS("animation-name", "none");
    await expect(target).toHaveCSS("opacity", "1");
    await expect(target).toHaveCSS("transform", "none");
  }
});

test("Hero: foco cancela a entrada do link", async ({ page }) => {
  await page.goto("/");
  const link = page.getByRole("link", { name: "Ver projetos" });
  await link.focus();
  await expect(link).toBeFocused();
  await expect(page.locator('[data-hero-enter="link"]')).toHaveCSS("animation-name", "none");
});
