import { readdirSync, readFileSync } from "node:fs";
import { expect, test, waitForHydration } from "./fixtures/test";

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

test("reveals só armam depois do idle e não escondem o que já apareceu", async ({ page }) => {
  await page.addInitScript(() => {
    window.requestIdleCallback = (callback) => {
      window.addEventListener(
        "motion-test-idle",
        () => callback({ didTimeout: false, timeRemaining: () => 50 }),
        { once: true },
      );
      return 1;
    };
  });
  await page.goto("/");
  await waitForHydration(page);
  const manifesto = page.getByRole("heading", { name: "Manifesto" }).locator("..");
  await manifesto.evaluate((element) => element.scrollIntoView({ block: "center" }));
  await expect(manifesto).toBeInViewport();
  await expect(manifesto).toHaveCSS("opacity", "1");
  const method = page.locator("#metodo li").first();
  await expect(method).toHaveCSS("opacity", "1");

  await expect
    .poll(async () => {
      await page.evaluate(() => window.dispatchEvent(new Event("motion-test-idle")));
      return method.evaluate((element) => getComputedStyle(element).opacity);
    })
    .toBe("0");
  await expect(manifesto).toHaveCSS("opacity", "1");

  await method.evaluate((element) => element.scrollIntoView({ block: "center" }));
  await expect(method).toHaveCSS("opacity", "1");
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(method).toHaveCSS("opacity", "1");
});

test("reduced motion restaura os reveals armados durante a visita", async ({ page }) => {
  await page.goto("/");
  const step = page.locator("#metodo li").first();
  await expect(step).toHaveCSS("opacity", "0");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(step).toHaveCSS("opacity", "1");
  await expect(step).toHaveCSS("transform", "none");
});

test.describe("reduced motion desde o carregamento", () => {
  test.use({ reducedMotion: "reduce" });

  test("GSAP fica fora das requisições e a galeria continua visível", async ({ page }) => {
    const chunks = readdirSync(".next/static/chunks").filter((filename) =>
      filename.endsWith(".js"),
    );
    const motionChunk = chunks.find((filename) => {
      const source = readFileSync(`.next/static/chunks/${filename}`, "utf8");
      return source.includes("armReveal") && source.includes("killAll");
    });
    expect(motionChunk).toBeDefined();
    const scripts: string[] = [];
    page.on("request", (request) => scripts.push(new URL(request.url()).pathname));
    await page.goto("/projetos/casa-na-cota-das-copas");
    await waitForHydration(page);
    const lastFigure = page.locator("figure").last();
    await lastFigure.scrollIntoViewIfNeeded();
    await expect(lastFigure).toHaveCSS("opacity", "1");
    expect(scripts).not.toContain(`/_next/static/chunks/${motionChunk}`);
  });
});

test("menu fecha por opacidade e devolve o foco imediatamente", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const button = page.getByRole("button", { name: "Menu", exact: true });
  const dialog = page.locator("#menu-principal");
  await button.click();
  await expect(dialog).toHaveCSS("opacity", "1");
  await page.keyboard.press("Escape");
  await expect(button).toBeFocused();
  await expect(dialog).not.toHaveAttribute("open", "");
  await expect(dialog).toHaveCSS("display", "none");
});

test("reveal de projeto em tela estreita usa só opacidade e libera o link ao receber foco", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const project = page.locator("#projetos article").last();
  const cover = project.locator('[data-reveal-item="cover"]');
  await expect(cover).toHaveCSS("opacity", "0");
  await expect(cover).toHaveCSS("transform", "none");
  await project.getByRole("link").focus();
  await expect(cover).toHaveCSS("opacity", "1");
});

test("só a navegação de ida pela capa inicia a transição compartilhada", async ({ page }) => {
  const slug = "casa-na-cota-das-copas";
  await page.goto("/");
  const card = page.locator("#projetos article").first();
  await card.locator("img").scrollIntoViewIfNeeded();
  await expect
    .poll(() => card.locator("img").evaluate((image) => (image as HTMLImageElement).naturalWidth))
    .toBeGreaterThan(0);
  await card.getByRole("link").click();
  await expect
    .poll(
      () =>
        page.evaluate(
          (name) =>
            getComputedStyle(document.documentElement, `::view-transition-group(${name})`)
              .animationDuration,
          `project-cover-${slug}`,
        ),
      { intervals: [10, 30, 50] },
    )
    .toBe("0.9s");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Casa na Cota das Copas");
  await page.goBack();
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Studio Arch");
  expect(
    await page.evaluate(() =>
      document.documentElement.matches(":active-view-transition-type(project-cover)"),
    ),
  ).toBe(false);
});
