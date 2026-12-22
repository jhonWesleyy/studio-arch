import { readFileSync } from "node:fs";
import { brotliCompressSync, gzipSync } from "node:zlib";
import type { Page } from "@playwright/test";
import { expect, test } from "./fixtures/test";

function scriptsRequested(page: Page) {
  const scripts = new Set<string>();
  page.on("response", (response) => {
    const path = new URL(response.url()).pathname;
    if (response.ok() && path.startsWith("/_next/static/") && path.endsWith(".js")) {
      scripts.add(path.slice("/_next/".length));
    }
  });
  return scripts;
}

function threeChunk(path: string): boolean {
  return readFileSync(`.next/${path}`, "utf8").includes("WebGLRenderer");
}

async function approachMethod(page: Page) {
  await page.locator(".method-scene-area").evaluate((area) => {
    const top = area.getBoundingClientRect().top + window.scrollY;
    window.scrollTo(0, top - window.innerHeight * 1.4);
  });
}

test.use({
  launchOptions: {
    args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
  },
});

test.describe("Método com WebGL", () => {
  test("carrega abaixo da dobra, preserva a altura do controle e mede o pacote", async ({
    page,
  }) => {
    const scripts = scriptsRequested(page);
    await page.goto("/", { waitUntil: "networkidle" });
    // A lista armada pelo G-07 confirma que os chunks do GSAP chegaram antes de aproximar o 3D.
    await expect(page.locator("#metodo li").first()).toHaveCSS("opacity", "0");
    const initial = new Set(scripts);
    expect([...initial].some(threeChunk)).toBe(false);
    const area = page.locator(".method-scene-area");
    const reserve = page.locator(".method-scene-controls");
    await page.addStyleTag({
      content:
        ".method-scene-controls button { font-size: 3rem; line-height: 1.5; letter-spacing: 0.12em; }",
    });
    const height = (await reserve.boundingBox())?.height;
    expect(height).toBeGreaterThanOrEqual(48);

    await approachMethod(page);
    const stop = page.getByRole("button", { name: "Parar animação" });
    await expect(stop).toBeVisible();
    await expect(area).not.toBeInViewport();
    expect((await reserve.boundingBox())?.height).toBe(height);
    await expect(area.locator("canvas")).toHaveAttribute("data-method-scene", "live");

    const newScripts = [...scripts].filter((path) => !initial.has(path));
    expect(newScripts.some(threeChunk)).toBe(true);
    const assets = newScripts.map((path) => readFileSync(`.next/${path}`));
    const gzipBytes = assets.reduce((total, asset) => total + gzipSync(asset).length, 0);
    const brotliBytes = assets.reduce(
      (total, asset) => total + brotliCompressSync(asset).length,
      0,
    );
    await test.info().attach("pacote sob demanda", {
      body: JSON.stringify({ gzipBytes, brotliBytes, chunks: newScripts }),
      contentType: "application/json",
    });
    expect(gzipBytes).toBeLessThanOrEqual(220_000);
    expect(brotliBytes).toBeLessThanOrEqual(220_000);
  });

  test("mantém a pausa ao navegar e devolve o foco ao Método quando perde elegibilidade", async ({
    page,
  }) => {
    await page.goto("/");
    await approachMethod(page);
    const canvas = page.locator(".method-scene-area canvas");
    const stop = page.getByRole("button", { name: "Parar animação" });
    const resume = page.getByRole("button", { name: "Retomar animação" });
    await stop.click();
    await expect(resume).toBeFocused();
    await expect(canvas).toHaveAttribute("data-method-scene", "poster");

    const requests = scriptsRequested(page);
    await page.getByRole("link", { name: "Casa na Cota das Copas" }).click();
    await expect(page).toHaveURL("/projetos/casa-na-cota-das-copas");
    await page.goBack();
    await expect(resume).toBeVisible();
    await expect(canvas).toHaveAttribute("data-method-scene", "poster");
    await resume.click();
    await expect(canvas).toHaveAttribute("data-method-scene", "live");
    expect([...requests].some(threeChunk)).toBe(false);

    await expect(stop).toBeFocused();
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(page.getByRole("heading", { name: "Método" })).toBeFocused();
    await expect(stop).toHaveCount(0);
    await expect(canvas).toHaveAttribute("data-method-scene", "poster");
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await approachMethod(page);
    await expect(stop).toHaveCount(0);
  });

  test("perder o contexto mostra o pôster e retira o controle com devolução do foco", async ({
    page,
  }) => {
    await page.goto("/");
    await approachMethod(page);
    const canvas = page.locator(".method-scene-area canvas");
    const stop = page.getByRole("button", { name: "Parar animação" });
    await stop.focus();
    await expect(canvas).toHaveAttribute("data-method-scene", "live");
    await canvas.evaluate((element: HTMLCanvasElement) => {
      element.getContext("webgl2")?.getExtension("WEBGL_lose_context")?.loseContext();
    });
    await expect(page.getByRole("heading", { name: "Método" })).toBeFocused();
    await expect(canvas).toHaveAttribute("data-method-scene", "poster");
    await expect(stop).toHaveCount(0);
  });
});

test("em tela estreita o pôster está disponível sem carregar o pacote 3D", async ({ page }) => {
  const scripts = scriptsRequested(page);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const poster = page.locator("#metodo picture img");
  await poster.scrollIntoViewIfNeeded();
  await expect
    .poll(() => poster.evaluate((image) => (image as HTMLImageElement).naturalWidth))
    .toBeGreaterThan(0);
  await expect(poster).toHaveAttribute("alt", "");
  await expect(page.getByRole("button", { name: "Parar animação" })).toHaveCount(0);
  expect([...scripts].some(threeChunk)).toBe(false);
});

test("Prime: canvas não provoca overflow ao trocar desktop por mobile", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await approachMethod(page);
  await expect(page.locator("#metodo canvas")).toHaveAttribute("data-method-scene", "live");
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(page.locator("#metodo canvas")).toHaveAttribute("data-method-scene", "poster");
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    ),
  ).toBeLessThanOrEqual(0);
});
