import { office } from "../src/content/office";
import { projects } from "../src/content/projects";
import type { Page } from "@playwright/test";
import { expect, test } from "./fixtures/test";

// SEO do build de produção (ADR-009; UX §11; IM07-55 a IM07-57). O build usa o .env.production:
// URL provisória (https://studio-arch.invalid) e conteúdo provisório, portanto não indexável. O caso
// indexável (sem meta robots e sem X-Robots-Tag) é provado nos testes unitários da decisão e do
// next.config.ts, que não dá para construir aqui sem conteúdo real.

const SITE = "https://studio-arch.invalid";

const pages = [
  {
    path: "/",
    title: "Studio Arch — Arquitetura residencial contemporânea",
    description:
      "Studio Arch é um projeto conceitual de arquitetura residencial contemporânea brasileira, criado para um portfólio de desenvolvimento front-end.",
    types: ["WebSite", "CreativeWork"],
  },
  ...projects.map((p) => ({
    path: "/projetos/" + p.slug,
    title: p.title + " — Studio Arch",
    description: p.searchDescription,
    types: ["CreativeWork", "BreadcrumbList"],
  })),
  {
    path: "/privacidade",
    title: "Política de privacidade — Studio Arch",
    description: "[CONTEÚDO: descrição curta da política de privacidade]",
    types: [],
  },
];

function meta(page: Page, selector: string) {
  return page.locator(`head meta[${selector}]`);
}

async function jsonLdGraphs(page: Page): Promise<Array<{ "@graph": Array<{ "@type": string }> }>> {
  const scripts = await page.locator('script[type="application/ld+json"]').allTextContents();
  return scripts.map((text) => JSON.parse(text) as { "@graph": Array<{ "@type": string }> });
}

// O Next emite a URL da raiz sem a barra final; "https://x" e "https://x/" são a mesma URL.
function absolute(path: string): string {
  return path === "/" ? SITE : `${SITE}${path}`;
}

for (const { path, title, description, types } of pages) {
  test(`${path}: título, descrição, canônica, OpenGraph, Twitter e noindex`, async ({ page }) => {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page).toHaveTitle(title);
    await expect(meta(page, 'name="description"')).toHaveAttribute("content", description);
    await expect(page.locator('head link[rel="canonical"]')).toHaveAttribute(
      "href",
      absolute(path),
    );
    await expect(meta(page, 'property="og:title"')).toHaveAttribute("content", title);
    await expect(meta(page, 'property="og:url"')).toHaveAttribute("content", absolute(path));
    await expect(meta(page, 'property="og:locale"')).toHaveAttribute("content", "pt_BR");
    await expect(meta(page, 'name="twitter:card"')).toHaveAttribute(
      "content",
      "summary_large_image",
    );
    // Não indexável pelas duas vias, da mesma decisão (IM07-55).
    await expect(meta(page, 'name="robots"')).toHaveAttribute("content", "noindex");
    expect(response?.headers()["x-robots-tag"]).toBe("noindex");

    const graphs = await jsonLdGraphs(page);
    const found = graphs.flatMap((graph) => graph["@graph"].map((node) => node["@type"]));
    expect(found).toEqual(types);
    const project = projects.find((item) => path === "/projetos/" + item.slug);
    const social = project ? project.sharingImage : office.sharingImage;
    if (!social) throw Error("Recorte social ausente");
    for (const selector of ['property="og:image"', 'name="twitter:image"']) {
      await expect(meta(page, selector)).toHaveAttribute("content", SITE + social.src);
    }
    expect(JSON.stringify(graphs)).not.toMatch(
      /Organization|#organizacao|Person|"creator"|"publisher"/,
    );
    if (project) {
      const urls = [project.cover, ...project.gallery].map((image) => {
        if (!("src" in image)) throw Error("Vista ausente");
        return SITE + image.src;
      });
      expect(graphs[0]?.["@graph"][0]).toMatchObject({ image: urls });
    } else {
      expect(JSON.stringify(graphs)).not.toContain('"image"');
    }
    if (path === "/")
      expect(graphs[0]?.["@graph"]).toMatchObject([
        { "@id": SITE + "/#site" },
        { "@id": SITE + "/#projeto-digital", description, isPartOf: { "@id": SITE + "/#site" } },
      ]);
    if (path.startsWith("/projetos/"))
      expect(graphs[0]?.["@graph"][0]).toMatchObject({
        "@id": SITE + path + "#projeto",
        inLanguage: "pt-BR",
        genre: "Projeto conceitual de arquitetura",
      });
  });
}

for (const project of projects)
  test(project.title + " — trilha no JSON-LD", async ({ page }) => {
    await page.goto("/projetos/" + project.slug);
    const [graph] = await jsonLdGraphs(page);
    const trail = graph?.["@graph"].find(
      (node) => node["@type"] === "BreadcrumbList",
    ) as unknown as {
      itemListElement: Array<{ position: number; name: string; item: string }>;
    };
    expect(trail.itemListElement).toEqual([
      { "@type": "ListItem", position: 1, name: "Início", item: `${SITE}/` },
      { "@type": "ListItem", position: 2, name: "Projetos", item: `${SITE}/#projetos` },
      {
        "@type": "ListItem",
        position: 3,
        name: project.title,
        item: SITE + "/projetos/" + project.slug,
      },
    ]);
  });

test("404: status 404, noindex, título e nenhuma canônica nem JSON-LD", async ({
  page,
  consoleErrors,
}) => {
  const response = await page.goto("/projetos/slug-inexistente");
  expect(response?.status()).toBe(404);
  await expect(page).toHaveTitle("Página não encontrada — Studio Arch");
  await expect(meta(page, 'name="robots"').first()).toHaveAttribute("content", "noindex");
  expect(response?.headers()["x-robots-tag"]).toBe("noindex");
  await expect(page.locator('head link[rel="canonical"]')).toHaveCount(0);
  expect(await jsonLdGraphs(page)).toEqual([]);
  // O Chromium registra a própria resposta 404 do documento como erro de console; só essa sai.
  const expected = "Failed to load resource: the server responded with a status of 404";
  const others = consoleErrors.filter((message) => !message.startsWith(expected));
  consoleErrors.length = 0;
  consoleErrors.push(...others);
});

test("robots.txt libera o rastreamento (sem Disallow) e aponta o sitemap", async ({ request }) => {
  const response = await request.get("/robots.txt");
  expect(response.status()).toBe(200);
  const body = await response.text();
  expect(body).not.toMatch(/^\s*Disallow:/im);
  expect(body).toMatch(/^User-Agent: \*$/m);
  expect(body).toMatch(/^Allow: \/$/m);
  expect(body).toContain(`Sitemap: ${SITE}/sitemap.xml`);
});

test("sitemap.xml lista as páginas com URL absoluta e sai com X-Robots-Tag noindex", async ({
  request,
}) => {
  const response = await request.get("/sitemap.xml");
  expect(response.status()).toBe(200);
  expect(response.headers()["x-robots-tag"]).toBe("noindex");
  const locations = [...(await response.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  expect(locations).toEqual([
    `${SITE}/`,
    `${SITE}/projetos/casa-na-cota-das-copas`,
    `${SITE}/projetos/casa-duas-soleiras`,
    SITE + "/projetos/casa-sombra-de-mare",
    SITE + "/projetos/casa-entre-dois-terreiros",
    SITE + "/privacidade",
  ]);
});
