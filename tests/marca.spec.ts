import { expect, test, waitForHydration } from "./fixtures/test";

// Sistema da marca no site (IM07-60): arquivos servidos, favicon declarado, logos carregadas no
// cabeçalho e no rodapé, cabeçalho com 80 px (IM07-49) e, a 320 px, logo e "Menu" sem sobreposição
// nem rolagem horizontal.

const brandFiles = [
  "/brand/studio-arch-principal.svg",
  "/brand/studio-arch-principal-inverso.svg",
  "/brand/studio-arch-secundaria.svg",
  "/brand/studio-arch-secundaria-inverso.svg",
  "/brand/studio-arch-simbolo.svg",
  "/brand/studio-arch-simbolo-inverso.svg",
];

test("SVGs da marca servidos como image/svg+xml", async ({ request }) => {
  for (const path of brandFiles) {
    const response = await request.get(path);
    expect(response.status(), path).toBe(200);
    expect(response.headers()["content-type"], path).toContain("image/svg+xml");
  }
});

test("favicon declarado no <head> e servido", async ({ page, request }) => {
  await page.goto("/");
  const href = await page.locator('head link[rel="icon"]').getAttribute("href");
  expect(href).not.toBeNull();
  const response = await request.get(href ?? "");
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("image/svg+xml");
});

// Logo do cabeçalho: 32 px a partir de breakpoint.sm (640 px); 24 px abaixo dele, porque a 320 px
// os 32 px não cabem com o "Menu" (IM07-60).
const viewports = [
  { name: "larga", width: 1280, height: 720, logoHeight: 32 },
  { name: "estreita", width: 390, height: 844, logoHeight: 24 },
  { name: "mínima", width: 320, height: 640, logoHeight: 24 },
];

for (const viewport of viewports) {
  test.describe(`tela ${viewport.name} (${viewport.width} px)`, () => {
    test.use({ viewport: { width: viewport.width, height: viewport.height } });

    test("logos carregadas, cabeçalho com 80 px, sem sobreposição nem rolagem lateral", async ({
      page,
    }) => {
      await page.goto("/");
      await waitForHydration(page);

      const header = page.locator("header");
      const logo = header.getByRole("img", { name: "Studio Arch" });
      const footerLogo = page.locator("footer").getByRole("img", { name: "Studio Arch" });
      await expect(logo).toHaveAttribute("src", "/brand/studio-arch-principal.svg");
      await expect(footerLogo).toHaveAttribute("src", "/brand/studio-arch-secundaria-inverso.svg");
      await footerLogo.scrollIntoViewIfNeeded();
      for (const image of [logo, footerLogo]) {
        await expect
          .poll(() => image.evaluate((element: HTMLImageElement) => element.naturalWidth))
          .toBeGreaterThan(0);
      }

      expect((await header.boundingBox())?.height).toBe(80);
      expect((await logo.boundingBox())?.height).toBe(viewport.logoHeight);
      expect((await footerLogo.boundingBox())?.height).toBe(64);
      // Largura pela proporção do SVG, nunca abaixo do mínimo aprovado (140 px; 200 px).
      expect((await logo.boundingBox())?.width).toBeGreaterThanOrEqual(140);
      expect((await footerLogo.boundingBox())?.width).toBeGreaterThanOrEqual(200);

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      // Negativo com a calha da barra de rolagem reservada (scrollbar-gutter: stable).
      expect(overflow, "rolagem horizontal").toBeLessThanOrEqual(0);

      // Abaixo de breakpoint.md, o "Menu" fica à direita da logo, sem se sobrepor a ela.
      const menu = page.getByRole("button", { name: "Menu" });
      if (await menu.isVisible()) {
        const logoLink = header.getByRole("link", { name: "Studio Arch" });
        const logoBox = await logoLink.boundingBox();
        const menuBox = await menu.boundingBox();
        if (logoBox === null || menuBox === null) throw new Error("logo ou Menu sem caixa");
        expect(logoBox.x + logoBox.width).toBeLessThanOrEqual(menuBox.x);
        expect(menuBox.x + menuBox.width).toBeLessThanOrEqual(viewport.width);
      }
    });
  });
}
