import type { Page } from "@playwright/test";
import { expect, gapBelowHeader, test, waitForHydration } from "./fixtures/test";

// Menu de telas pequenas (UX §7.2; UX04-06; IM07-48), abaixo de breakpoint.md (48rem = 768 px).
test.use({ viewport: { width: 390, height: 844 } });

const menuButton = (page: Page) => page.getByRole("button", { name: "Menu" });
const dialog = (page: Page) => page.locator("dialog#menu-principal");
const isModalOpen = (page: Page) =>
  page.evaluate(() => document.querySelector("dialog#menu-principal")?.matches(":modal") ?? false);

async function openWithKeyboard(page: Page) {
  await menuButton(page).focus();
  await page.keyboard.press("Enter");
  await expect(dialog(page)).toHaveAttribute("open", "");
}

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await waitForHydration(page);
});

test("abre por teclado: estado exposto, modal, foco no primeiro link e fundo inerte", async ({
  page,
}) => {
  await expect(menuButton(page)).toHaveAttribute("aria-expanded", "false");
  await openWithKeyboard(page);
  await expect(menuButton(page)).toHaveAttribute("aria-expanded", "true");
  expect(await isModalOpen(page)).toBe(true);
  await expect(dialog(page).getByRole("link", { name: "Projetos" })).toBeFocused();

  // Fundo inerte: um link de main não recebe foco nem por script.
  const focusedBehind = await page.evaluate(() => {
    const link = document.querySelector<HTMLAnchorElement>("main a");
    link?.focus();
    return link !== null && document.activeElement === link;
  });
  expect(focusedBehind).toBe(false);
});

test("Tab circula só dentro do menu (e pela interface do navegador)", async ({ page }) => {
  await openWithKeyboard(page);
  // 4 links + "Fechar" = 5 elementos; duas voltas completas. Limitação aceita do <dialog> modal:
  // o ciclo passa pela interface do navegador (sem foco na página, activeElement = body). O foco
  // nunca chega a um elemento da página fora do menu, e volta ao menu.
  const places: string[] = [];
  for (let step = 0; step < 12; step += 1) {
    await page.keyboard.press("Tab");
    const place = await page.evaluate(() => {
      const active = document.activeElement;
      if (active === null || active === document.body) return "navegador";
      return active.closest("dialog#menu-principal") !== null ? "menu" : "fora";
    });
    places.push(place);
  }
  expect(places, "foco fora do menu").not.toContain("fora");
  expect(places.filter((place) => place === "menu").length).toBeGreaterThanOrEqual(10);
});

test("Esc e Fechar fecham e devolvem o foco ao Menu", async ({ page }) => {
  await openWithKeyboard(page);
  await page.keyboard.press("Escape");
  await expect(dialog(page)).not.toHaveAttribute("open", "");
  await expect(menuButton(page)).toHaveAttribute("aria-expanded", "false");
  await expect(menuButton(page)).toBeFocused();

  await openWithKeyboard(page);
  await dialog(page).getByRole("button", { name: "Fechar" }).click();
  await expect(dialog(page)).not.toHaveAttribute("open", "");
  await expect(menuButton(page)).toBeFocused();
});

test("escolher um link fecha o menu e leva o foco ao heading de destino", async ({ page }) => {
  await openWithKeyboard(page);
  await dialog(page).getByRole("link", { name: "Estúdio" }).focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL("/#estudio");
  await expect(dialog(page)).not.toHaveAttribute("open", "");
  const heading = page.getByRole("heading", { level: 2, name: "Estúdio" });
  await expect(heading).toBeFocused();
  await expect.poll(() => gapBelowHeader(page, heading)).toBeGreaterThanOrEqual(0);
});

test("o menu aberto fecha ao cruzar breakpoint.md", async ({ page }) => {
  await openWithKeyboard(page);
  await page.setViewportSize({ width: 1024, height: 844 });
  await expect(dialog(page)).not.toHaveAttribute("open", "");
  await expect(menuButton(page)).toBeHidden();
  await expect(page.getByRole("navigation", { name: "Principal" })).toBeVisible();
});
