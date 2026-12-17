import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { ProjectCover, ProjectGallery } from "../src/features/projects/components/project-images";
import type { ContentImage } from "../src/types/content";
import { expect, test } from "./fixtures/test";

const path = "/projetos/casa-provisoria-1";

test("o otimizador recusa caminhos fora da lista local e consultas na origem", async ({
  request,
}) => {
  for (const url of ["/icon.svg", "/images/capa.jpg?v=1", "/brand/studio-arch-principal.svg?v=1"]) {
    const response = await request.get("/_next/image", { params: { url, w: 640, q: 75 } });
    expect(response.status()).toBe(400);
    expect(await response.text()).toContain('"url" parameter is not allowed');
  }
});

test.use({ javaScriptEnabled: false });

for (const id of [1, 2]) {
  test(`projeto ${id}: reservas acessíveis e navegação sem JavaScript`, async ({ page }) => {
    await page.goto(`/projetos/casa-provisoria-${id}`);
    const figures = page.locator("main figure");
    await expect(figures).toHaveCount(4);
    await expect(figures.first()).toHaveText(`[CONTEÚDO: capa do projeto ${id}]`);
    await expect(figures.last()).toHaveText(`[CONTEÚDO: imagem 4 do projeto ${id}]`);
    await expect(page.locator("main img, head meta[property='og:image']")).toHaveCount(0);
    await expect(
      page.getByText("Projeto conceitual de arquitetura desenvolvido para fins de portfólio."),
    ).toBeVisible();
    await page.setViewportSize({ width: 320, height: 680 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
    await page.getByRole("link", { name: "Voltar a Projetos" }).click();
    await expect(page).toHaveURL("/#projetos");
  });
}

// Exercita os componentes reais com dados exclusivos do teste. O acervo do build continua
// pendente. O navegador recebe o HTML do servidor sem hidratação e o CSS de produção.
const cover = {
  src: "/images/teste/capa.png",
  width: 1200,
  height: 800,
  origin: "render",
  decorative: false,
  provisorio: false,
  text: { alt: "Fachada de madeira", credit: "Crédito de teste" },
} satisfies ContentImage;

test("capa antecipada, galeria sob demanda e espaço estável com falha de decodificação", async ({
  page,
}) => {
  await page.goto(path);
  const gallery = [1, 2, 3].map((n): ContentImage => ({
    ...cover,
    src: `/images/teste/${n}.png`,
    text: { alt: `Pátio ${n}`, caption: `Vista ${n}` },
  }));
  const markup =
    renderToStaticMarkup(createElement(ProjectCover, { image: cover })) +
    renderToStaticMarkup(createElement(ProjectGallery, { images: gallery }));
  let release!: () => void;
  const response = new Promise<void>((resolve) => {
    release = resolve;
  });
  await page.route("**/_next/image?**", async (route) => {
    await response;
    const broken = new URL(route.request().url()).searchParams.get("url") === cover.src;
    await route.fulfill({
      contentType: "image/png",
      body: broken
        ? Buffer.from("arquivo inválido")
        : Buffer.from(
            "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=",
            "base64",
          ),
    });
  });
  await page
    .locator("main figure")
    .first()
    .evaluate((node, html) => {
      node.parentElement!.innerHTML = html;
    }, markup);
  const area = page.locator("main section").first();
  const images = area.locator("img");
  await expect(images).toHaveCount(4);
  await expect(area.locator('link[rel="preload"][as="image"]')).toHaveCount(1);
  await expect(area.locator('img[loading="lazy"]')).toHaveCount(3);
  await expect(area.locator("img:not([alt])")).toHaveCount(0);
  await expect(images.first()).toHaveAttribute("alt", cover.text.alt);
  await expect(area.getByText(cover.text.credit)).toBeVisible();
  await expect(area.getByText("Vista 3")).toBeVisible();

  for (const width of [390, 800, 1280, 1680]) {
    await page.setViewportSize({ width, height: 800 });
    // Compara a fórmula de sizes com a largura efetiva da grade em cada breakpoint.
    const errors = await images.evaluateAll((nodes) =>
      nodes.map((node) => {
        const img = node as HTMLImageElement;
        const value = img.sizes.replace(
          /^\((min-width: [^)]+)\) (.+), (calc\(.+\))$/,
          (_, query, large, small) => (matchMedia("(" + query + ")").matches ? large : small),
        );
        const probe = document.createElement("div");
        // O Container recebe a largura útil do body. A calha reservada por
        // scrollbar-gutter: stable entra em 100vw, mas fica fora dessa largura.
        probe.style.width = value.replace("100vw", "100%");
        document.body.append(probe);
        const delta = Math.abs(
          probe.getBoundingClientRect().width - img.getBoundingClientRect().width,
        );
        probe.remove();
        return delta;
      }),
    );
    expect(Math.max(...errors)).toBeLessThan(1);
  }
  const next = page.getByRole("heading", { name: "Ficha técnica" });
  await page.evaluate(async () => {
    await document.fonts.ready;
  });
  const before = await next.boundingBox();
  release();
  const decoded = await images.evaluateAll(async (nodes) => {
    const results = await Promise.allSettled(
      nodes.map((node) => (node as HTMLImageElement).decode()),
    );
    return results.map((result) => result.status);
  });
  expect(decoded).toEqual(["rejected", "fulfilled", "fulfilled", "fulfilled"]);
  expect(await next.boundingBox()).toEqual(before);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.getByRole("link", { name: "Voltar a Projetos" })).toHaveAttribute(
    "href",
    "/#projetos",
  );
});
