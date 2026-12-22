import { expect, test } from "./fixtures/test";

// Melhoria progressiva: leitura e navegação sem JavaScript (ADR-005; motion-architecture.md §5,
// "Sem JavaScript"; IM07-48).
test.use({ javaScriptEnabled: false });

test("links internos funcionam como links comuns (com recarga)", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Studio Arch");
  await page.getByRole("link", { name: "Casa na Cota das Copas" }).click();
  await expect(page).toHaveURL("/projetos/casa-na-cota-das-copas");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Casa na Cota das Copas");
  await page.getByRole("link", { name: "Voltar à seleção de projetos" }).click();
  await expect(page).toHaveURL("/#projeto-casa-na-cota-das-copas");
  await expect(page.getByRole("link", { name: "Casa na Cota das Copas" })).toBeInViewport();
});

test("cabeçalho fica no estado topo, mesmo rolando", async ({ page }) => {
  await page.goto("/");
  await page.mouse.wheel(0, 600);
  await expect(page.locator("header")).toHaveAttribute("data-header-state", "topo");
});

test.describe("telas pequenas", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test('"Menu" é um link para a navegação do rodapé', async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("button", { name: "Menu" })).toHaveCount(0);
    await page.getByRole("link", { name: "Menu" }).click();
    await expect(page).toHaveURL("/#navegacao-rodape");
    const footerNav = page.getByRole("navigation", { name: "Rodapé" });
    await expect(footerNav).toBeInViewport();
    await expect(footerNav.getByRole("link", { name: "Contato" })).toBeVisible();
  });
});
