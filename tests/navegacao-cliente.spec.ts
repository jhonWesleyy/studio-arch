import type { Page, Request } from "@playwright/test";
import { expect, gapBelowHeader, test, waitForHydration } from "./fixtures/test";

// Prova da navegação interna no cliente (3D06-09; condição 4 do G6; critério da IM07-54). Em cada
// caso, os três sinais juntos:
//   a) marcador gravado em window antes da navegação continua existindo (mesmo documento);
//   b) nenhuma requisição com resourceType "document" durante a navegação;
//   c) performance.timeOrigin inalterado: cada documento novo tem a própria origem de tempo. Substitui
//      o "getEntriesByType('navigation').length === 1", que não distingue recarga (cada documento
//      novo também começa com uma entrada); correção da IM07-54 aprovada pelo usuário em 2026-12-13.
// Na volta, também um segundo marcador gravado na página de projeto: se a volta fosse uma
// restauração do bfcache depois de uma navegação real, a página principal voltaria com o primeiro
// marcador, mas sem o segundo.

const PROJECT_TITLE = "Casa na Cota das Copas";

type Watch = { documents: string[]; timeOrigin: number };

/** Grava o marcador, lê a origem de tempo do documento e registra as requisições de documento. */
async function watchNavigation(page: Page, marker: string): Promise<Watch> {
  await page.evaluate((name) => Reflect.set(window, name, true), marker);
  const timeOrigin = await page.evaluate(() => performance.timeOrigin);
  const documents: string[] = [];
  page.on("request", (request: Request) => {
    if (request.resourceType() === "document") documents.push(request.url());
  });
  return { documents, timeOrigin };
}

async function expectClientNavigation(page: Page, markers: string[], watch: Watch) {
  for (const marker of markers) {
    const kept = await page.evaluate((name) => Reflect.get(window, name) === true, marker);
    expect(kept, `marcador ${marker} em window`).toBe(true);
  }
  expect(watch.documents, "requisições de documento").toEqual([]);
  const timeOrigin = await page.evaluate(() => performance.timeOrigin);
  expect(timeOrigin, "performance.timeOrigin (mesmo documento)").toBe(watch.timeOrigin);
}

test("ida (principal → projeto) e volta pelo histórico sem recarga, com rolagem restaurada", async ({
  page,
}) => {
  await page.goto("/");
  await waitForHydration(page);
  // O link deve estar inteiramente visível antes da medição para que o clique não role a página.
  await page
    .getByRole("link", { name: PROJECT_TITLE })
    .evaluate((link) => link.scrollIntoView({ block: "center" }));
  const scrollBefore = await page.evaluate(() => window.scrollY);
  // A prova da restauração só vale se havia rolagem a restaurar.
  expect(scrollBefore).toBeGreaterThan(100);

  const watch = await watchNavigation(page, "__marcadorPrincipal");

  // Ida
  await page.getByRole("link", { name: PROJECT_TITLE }).click();
  await expect(page).toHaveURL("/projetos/casa-na-cota-das-copas");
  await expect(page.getByRole("heading", { level: 1, name: PROJECT_TITLE })).toBeVisible();
  await expectClientNavigation(page, ["__marcadorPrincipal"], watch);

  // Volta
  await page.evaluate(() => Reflect.set(window, "__marcadorProjeto", true));
  await page.goBack();
  await expect(page).toHaveURL("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Studio Arch");
  await expectClientNavigation(page, ["__marcadorPrincipal", "__marcadorProjeto"], watch);

  // Rolagem restaurada; tolerância de 1 px: só arredondamento de subpixel (IM07-54).
  await expect
    .poll(async () => Math.abs((await page.evaluate(() => window.scrollY)) - scrollBefore))
    .toBeLessThanOrEqual(1);

  // A volta pelo histórico não move o foco para um heading (IM07-51).
  const focusedTag = await page.evaluate(() => document.activeElement?.tagName ?? "");
  expect(["H1", "H2", "H3", "H4", "H5", "H6"]).not.toContain(focusedTag);
});

test("âncora de outra página (projeto → /#contato) sem recarga, heading focado e visível", async ({
  page,
}) => {
  await page.goto("/projetos/casa-na-cota-das-copas");
  await waitForHydration(page);
  const watch = await watchNavigation(page, "__marcadorProjeto");

  await page
    .getByRole("navigation", { name: "Principal" })
    .getByRole("link", { name: "Contato" })
    .click();
  await expect(page).toHaveURL("/#contato");

  const heading = page.getByRole("heading", { level: 2, name: "Contato" });
  await expect(heading).toBeFocused();
  await expect(heading).toBeInViewport();
  await expectClientNavigation(page, ["__marcadorProjeto"], watch);
  // O heading de destino fica inteiro abaixo do cabeçalho (WCAG 2.4.11; UX §7.4).
  await expect.poll(() => gapBelowHeader(page, heading)).toBeGreaterThanOrEqual(0);
});

test("retorno pelo topo da ficha foca o projeto na seleção", async ({ page }) => {
  await page.goto("/#projetos");
  await waitForHydration(page);
  const watch = await watchNavigation(page, "__marcadorRetorno");
  const card = page.getByRole("link", { name: "Casa na Cota das Copas" });
  await card.press("Enter");
  await expect(page).toHaveURL("/projetos/casa-na-cota-das-copas");
  await page.getByRole("link", { name: "Voltar à seleção de projetos" }).press("Enter");
  await expect(page).toHaveURL("/#projeto-casa-na-cota-das-copas");
  await expect(card).toBeFocused();
  await expect(card).toBeInViewport();
  await expectClientNavigation(page, ["__marcadorRetorno"], watch);
});
