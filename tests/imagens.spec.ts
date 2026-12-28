import { projects, neighborProjects } from "../src/content/projects";
import type { Page } from "@playwright/test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { ProjectCover, ProjectGallery } from "../src/features/projects/components/project-images";
import type { ContentImage } from "../src/types/content";
import { expect, test } from "./fixtures/test";

const path = "/projetos/casa-na-cota-das-copas";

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

test.describe("capa no perfil mobile do Lighthouse", () => {
  test.use({ viewport: { width: 412, height: 823 }, deviceScaleFactor: 1.75, isMobile: true });

  test("preload prioritário e breakpoint de imagem de 656 px", async ({ page }) => {
    await page.goto(path);
    const cover = page.locator("main figure img").first();
    const preload = page.locator('head link[rel="preload"][as="image"][imagesrcset]');
    await expect(preload).toHaveCount(1);
    await expect(preload).toHaveAttribute("fetchpriority", "high");
    await expect(cover).toHaveAttribute("fetchpriority", "high");
    await expect(preload).toHaveAttribute(
      "imagesrcset",
      (await cover.getAttribute("srcset")) ?? "",
    );
    await expect(preload).toHaveAttribute("imagesizes", (await cover.getAttribute("sizes")) ?? "");
    const selectedWidth = await cover.evaluate(async (image: HTMLImageElement) => {
      await image.decode();
      return new URL(image.currentSrc).searchParams.get("w");
    });
    expect(selectedWidth).toBe("656");
  });
});

// O espaço reservado por scrollbar-gutter: stable varia conforme o navegador.
async function expectNoOverflow(page: Page) {
  const { content, available } = await page.evaluate(() => ({
    content: document.documentElement.scrollWidth,
    available: document.body.clientWidth,
  }));
  expect(content).toBeLessThanOrEqual(available);
}

for (const project of projects) {
  test(project.title + " — vistas, sequência e navegação sem JavaScript", async ({ page }) => {
    await page.goto("/projetos/" + project.slug);
    const images = page.locator("main figure img");
    await expect(images).toHaveCount(6);
    await expect(
      page.getByText("Studio Arch — visualização conceitual", { exact: true }),
    ).toHaveCount(6);
    await expect(page.locator('main figure img[loading="lazy"]')).toHaveCount(5);
    const views = [project.cover, ...project.gallery];
    for (const [index, view] of views.entries()) {
      if (!("src" in view)) throw Error("Reserva inesperada");
      const image = images.nth(index);
      await expect(image).toHaveAttribute("alt", view.text.alt);
      expect(new URL((await image.getAttribute("src"))!, page.url()).searchParams.get("url")).toBe(
        view.src,
      );
    }
    await expect(
      page.getByText("Projeto conceitual de arquitetura.", { exact: true }),
    ).toBeVisible();
    await page.setViewportSize({ width: 320, height: 680 });
    await expectNoOverflow(page);
    const { previous, next } = neighborProjects(project.slug)!;
    const neighbors = page.getByRole("region", { name: "Outros projetos" });
    await expect(neighbors.getByRole("heading", { level: 3 })).toHaveText([
      previous.title,
      next.title,
    ]);
    await expect(neighbors.locator('img[loading="lazy"]')).toHaveCount(2);
    await expect(page.getByRole("link", { name: previous.title })).toHaveAttribute(
      "href",
      "/projetos/" + previous.slug,
    );
    await page.getByRole("link", { name: next.title }).click();
    await expect(page).toHaveURL("/projetos/" + next.slug);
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
  const next = page.getByRole("heading", { name: "Sobre o projeto" });
  await page.evaluate(async () => {
    await document.fonts.ready;
  });
  const before = await next.boundingBox();
  release();
  // Confere o resultado final: uma troca de candidato responsivo pode rejeitar decode()
  // durante o redimensionamento, mesmo para uma imagem válida.
  await expect
    .poll(() =>
      images.evaluateAll(async (nodes) => {
        const results = await Promise.allSettled(
          nodes.map((node) => (node as HTMLImageElement).decode()),
        );
        return results.map((result) => result.status);
      }),
    )
    .toEqual(["rejected", "fulfilled", "fulfilled", "fulfilled"]);
  expect(await next.boundingBox()).toEqual(before);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.getByRole("link", { name: "Voltar a Projetos" })).toHaveAttribute(
    "href",
    "/#projetos",
  );
});

test("principal sem JavaScript — leitura, grade, imagens e Método", async ({ page }) => {
  await page.goto("/");
  const main = page.locator("main");
  await expect(
    main.getByText("Studio Arch — visualização conceitual", { exact: true }),
  ).toHaveCount(6);
  await expect(main.getByText(/geradas? com IA/)).toHaveCount(3);
  await expect(main.getByText(/publicação .*pendente/)).toHaveCount(0);
  await expect(main.locator("section")).toHaveCount(6);
  await expect(main.locator("h2")).toHaveText([
    "Manifesto",
    "Projetos",
    "Método",
    "Estúdio",
    "Contato",
  ]);
  await expect(main.locator("#metodo ol li")).toHaveCount(5);
  for (const name of [
    "Programa",
    "Implantação",
    "Organização espacial",
    "Aberturas",
    "Materialidade",
  ]) {
    await expect(main.getByRole("heading", { name, exact: true })).toBeVisible();
  }
  await expect(main.locator("#projetos a")).toHaveCount(4);
  for (const p of projects)
    await expect(main.getByRole("link", { name: p.title, exact: true })).toHaveCount(1);
  await expect(main.locator('img[loading="lazy"]')).toHaveCount(6);
  const poster = main.locator("#metodo picture img");
  await expect(poster).toHaveAttribute("loading", "lazy");
  await expect(poster).toHaveAttribute("alt", "");
  await expect(main.locator("#metodo canvas")).toBeHidden();
  const hero = main.locator("img").first();
  await expect(hero).toHaveAttribute("alt", /^Da entrada,/);
  await expect(hero).toHaveAttribute("src", /01\.03\.webp/);
  await expect(main.locator("#estudio img")).toHaveAttribute(
    "alt",
    /^Maquete da Casa entre Dois Terreiros/,
  );
  for (const width of [320, 390, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 800 });
    await expectNoOverflow(page);
    const metrics = await hero.evaluate((img: HTMLImageElement) => {
      const stage = img.closest<HTMLElement>(".prime-hero-stage")!;
      return {
        stageWidth: stage.clientWidth,
        stageHeight: stage.clientHeight,
        // O zoom CSS do Hero também roda sem JavaScript e transforma a caixa visual.
        imageWidth: img.offsetWidth,
        imageHeight: img.offsetHeight,
        objectFit: getComputedStyle(img).objectFit,
      };
    });
    expect(metrics.imageWidth, `largura da imagem a ${width} px`).toBe(metrics.stageWidth);
    expect(metrics.imageHeight, `altura da imagem a ${width} px`).toBe(metrics.stageHeight);
    expect(metrics.objectFit).toBe("cover");
    await expect(hero).toHaveAttribute("sizes", "100vw");
    await expect(main.getByRole("heading", { level: 1 })).toBeVisible();
  }
  await main.getByRole("link", { name: "Ver projetos" }).click();
  await expect(page).toHaveURL("/#projetos");
});
