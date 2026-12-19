import { expect, test } from "./fixtures/test";

// Rotas da UX04-02 servidas pelo build de produção (IM07-01, critério 3).

const routes = [
  { path: "/", h1: "Studio Arch — Arquitetura residencial contemporânea" },
  { path: "/projetos/casa-na-cota-das-copas", h1: "Casa na Cota das Copas" },
  { path: "/projetos/casa-duas-soleiras", h1: "Casa Duas Soleiras" },
  { path: "/projetos/casa-sombra-de-mare", h1: "Casa Sombra de Maré" },
  { path: "/projetos/casa-entre-dois-terreiros", h1: "Casa entre Dois Terreiros" },
  { path: "/privacidade", h1: "Política de privacidade" },
];

for (const { path, h1 } of routes) {
  test(`${path} responde 200 com o H1 esperado`, async ({ page }) => {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toHaveAccessibleName(h1);
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
  });
}

for (const path of ["/projetos/slug-inexistente", "/rota-inexistente"]) {
  test(`${path} responde 404 com a página não encontrada`, async ({ page, consoleErrors }) => {
    const response = await page.goto(path);
    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Página não encontrada");
    // O Chromium registra a própria resposta 404 do documento como erro de console; só essa
    // mensagem é aceita, e só neste teste.
    const expected = "Failed to load resource: the server responded with a status of 404";
    const others = consoleErrors.filter((message) => !message.startsWith(expected));
    consoleErrors.length = 0;
    consoleErrors.push(...others);
  });
}
