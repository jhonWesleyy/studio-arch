import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";
import { chromium } from "@playwright/test";

const require = createRequire(import.meta.url);
// Usa o mesmo Sharp que o Next.js carrega no servidor.
const sharp = createRequire(require.resolve("next/package.json"))("sharp");
const base = process.env.STUDIO_IMAGE_URL ?? "http://localhost:3181";
const output = process.env.STUDIO_IMAGE_OUTPUT ?? "/tmp/studio-arch-08-images";
const runs = Number(process.env.STUDIO_IMAGE_RUNS ?? 5);
if (!Number.isSafeInteger(runs) || runs < 1) throw new Error("Número de rodadas inválido");
mkdirSync(output, { recursive: true });

const profiles = {
  desktop: { width: 1440, height: 900, mobile: false },
  mobile: { width: 390, height: 844, mobile: true },
};
const projects = [
  "casa-na-cota-das-copas",
  "casa-duas-soleiras",
  "casa-sombra-de-mare",
  "casa-entre-dois-terreiros",
];
const hero = "main section:first-of-type img";
const gallery = '[aria-labelledby="sobre-titulo"] figure img';
const cover = "main figure img";
const formats = ["webp", "avif"];
const placeholder = await sharp({
  create: { width: 1, height: 1, channels: 3, background: "white" },
})
  .png()
  .toBuffer();
const contextOptions = ({ width, height, mobile }) => ({
  viewport: { width, height },
  deviceScaleFactor: mobile ? 2 : 1,
  isMobile: mobile,
  hasTouch: mobile,
});

async function imageURL(locator) {
  await locator.scrollIntoViewIfNeeded();
  return locator.evaluate(async (image) => {
    await image.decode();
    return image.currentSrc;
  });
}

async function discover(browser) {
  const entries = [];
  for (const [profile, settings] of Object.entries(profiles)) {
    const context = await browser.newContext(contextOptions(settings));
    try {
      // O navegador resolve sizes/srcset sem aquecer o cache do otimizador.
      await context.route("**/_next/image?*", (route) =>
        route.fulfill({ contentType: "image/png", body: placeholder }),
      );
      const page = await context.newPage();
      await page.goto(new URL("/", base).href);
      entries.push({
        profile,
        kind: "hero",
        project: null,
        url: await imageURL(page.locator(hero)),
      });
      for (const project of projects) {
        await page.goto(new URL(`/projetos/${project}`, base).href);
        const images = page.locator(gallery);
        if ((await images.count()) !== 5) throw new Error(`Galeria inesperada em ${project}`);
        for (const image of await images.all()) {
          entries.push({ profile, kind: "gallery", project, url: await imageURL(image) });
        }
      }
      await page.goto(new URL(`/projetos/${projects[0]}`, base).href);
      entries.push({
        profile,
        kind: "cover",
        project: projects[0],
        url: await imageURL(page.locator(cover).first()),
      });
    } finally {
      await context.close();
    }
  }
  return entries;
}

async function variant(url, format) {
  const start = performance.now();
  const response = await fetch(url, { headers: { Accept: `image/${format}` } });
  const body = Buffer.from(await response.arrayBuffer());
  const ms = Math.round(performance.now() - start);
  if (!response.ok || response.headers.get("content-type") !== `image/${format}`) {
    throw new Error(`Formato inesperado para ${url} (${format}, HTTP ${response.status})`);
  }
  return { body, bytes: body.length, cache: response.headers.get("x-nextjs-cache"), ms };
}

const decoded = (image) => image.toColourspace("srgb").removeAlpha().raw().toBuffer();

function psnr(actual, reference) {
  if (actual.length !== reference.length) throw new Error("Dimensões diferentes no PSNR");
  let error = 0;
  for (let index = 0; index < actual.length; index++)
    error += (actual[index] - reference[index]) ** 2;
  return error ? Math.round(100 * 10 * Math.log10((255 ** 2 * actual.length) / error)) / 100 : null;
}

async function benchmark(entries) {
  const variants = new Map();
  for (const [index, url] of [...new Set(entries.map((entry) => entry.url))].entries()) {
    const request = new URL(url);
    const source = request.searchParams.get("url");
    if (!source?.startsWith("/images/") || source.includes(".."))
      throw new Error(`Origem inválida: ${source}`);
    const first = index % 2 === 0 ? formats : [...formats].reverse();
    const result = {};
    for (const format of first) result[format] = await variant(url, format);
    const webp = await sharp(result.webp.body).metadata();
    const avif = await sharp(result.avif.body).metadata();
    if (webp.width !== avif.width || webp.height !== avif.height)
      throw new Error(`Dimensões divergentes: ${source}`);
    const original = readFileSync(join("public", source));
    const reference = await decoded(sharp(original).resize(webp.width, webp.height));
    for (const format of formats) {
      result[format].psnr = psnr(await decoded(sharp(result[format].body)), reference);
    }
    variants.set(url, {
      source,
      width: webp.width,
      height: webp.height,
      quality: request.searchParams.get("q"),
      ...result,
    });
  }
  return variants;
}

function observeVitals() {
  const lcp = [];
  const shifts = [];
  const lcpObserver = new PerformanceObserver((entries) => lcp.push(...entries.getEntries()));
  const shiftObserver = new PerformanceObserver((entries) => shifts.push(...entries.getEntries()));
  lcpObserver.observe({ type: "largest-contentful-paint", buffered: true });
  shiftObserver.observe({ type: "layout-shift", buffered: true });
  window.studioImageVitals = () => {
    lcp.push(...lcpObserver.takeRecords());
    shifts.push(...shiftObserver.takeRecords());
    let first = -Infinity;
    let last = -Infinity;
    let total = 0;
    let cls = 0;
    for (const entry of shifts) {
      if (entry.hadRecentInput) continue;
      if (entry.startTime - last >= 1000 || entry.startTime - first >= 5000) {
        first = entry.startTime;
        total = 0;
      }
      last = entry.startTime;
      total += entry.value;
      cls = Math.max(cls, total);
    }
    return { lcp: lcp.at(-1)?.startTime ?? null, lcpNode: lcp.at(-1)?.element?.nodeName, cls };
  };
}

async function pageTiming(browser, settings, format, kind) {
  const context = await browser.newContext(contextOptions(settings));
  try {
    await context.addInitScript(observeVitals);
    await context.route("**/_next/image?*", (route) =>
      route.continue({
        headers: { ...route.request().headers(), accept: `image/${format}` },
      }),
    );
    const page = await context.newPage();
    const images = new Map();
    page.on("response", (response) =>
      images.set(response.url(), response.headers()["content-type"]),
    );
    const cdp = await context.newCDPSession(page);
    if (settings.mobile) {
      await cdp.send("Network.enable");
      await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
      await cdp.send("Network.emulateNetworkConditions", {
        offline: false,
        latency: 150,
        downloadThroughput: 200_000,
        uploadThroughput: 93_750,
        connectionType: "cellular4g",
      });
    }
    const path = kind === "home" ? "/" : `/projetos/${projects[0]}`;
    await page.goto(new URL(path, base).href, { waitUntil: "load" });
    const primary = page.locator(kind === "home" ? hero : cover).first();
    const selected = await primary.evaluate(async (image) => {
      await image.decode();
      return image.currentSrc;
    });
    if (images.get(selected) !== `image/${format}`) throw new Error("Formato incorreto na página");
    await page.waitForFunction(() => window.studioImageVitals().lcp !== null);
    await page.waitForTimeout(300);
    const initial = await page.evaluate(() => window.studioImageVitals());
    if (kind === "project") {
      for (const image of await page.locator(gallery).all()) await imageURL(image);
    }
    const whole = await page.evaluate(() => window.studioImageVitals());
    return { ...initial, clsThroughGallery: whole.cls };
  } finally {
    await context.close();
  }
}

async function qualitySheet(entries, variants) {
  const desktop = entries.filter((entry) => entry.profile === "desktop");
  const samples = [
    desktop.find((entry) => entry.kind === "hero"),
    ...projects.map((project) =>
      desktop.filter((entry) => entry.kind === "gallery" && entry.project === project).at(1),
    ),
  ];
  const width = 420;
  const height = 260;
  const gutter = 8;
  const layers = [];
  for (const [row, sample] of samples.entries()) {
    const images = variants.get(sample.url);
    for (const [column, format] of formats.entries()) {
      const input = await sharp(images[format].body)
        .extract({
          left: Math.floor((images.width - width) / 2),
          top: Math.floor((images.height - height) / 2),
          width,
          height,
        })
        .png()
        .toBuffer();
      layers.push({ input, left: column * (width + gutter), top: row * (height + gutter) });
    }
  }
  await sharp({
    create: {
      width: width * 2 + gutter,
      height: height * samples.length + gutter * (samples.length - 1),
      channels: 3,
      background: "white",
    },
  })
    .composite(layers)
    .png()
    .toFile(join(output, "comparacao.png"));
}

const browser = await chromium.launch();
try {
  const entries = await discover(browser);
  const measured = await benchmark(entries);
  await qualitySheet(entries, measured);
  writeFileSync(
    join(output, "variantes.json"),
    JSON.stringify(
      entries.map(({ url, ...entry }) => {
        const { webp, avif, ...data } = measured.get(url);
        const stats = ({ bytes, cache, ms, psnr }) => ({ bytes, cache, ms, psnr });
        return { ...entry, url, ...data, webp: stats(webp), avif: stats(avif) };
      }),
      null,
      2,
    ),
  );
  const timings = [];
  for (let run = 1; run <= runs; run++) {
    for (const [profile, settings] of Object.entries(profiles)) {
      const order = run % 2 ? formats : [...formats].reverse();
      for (const format of order) {
        for (const kind of ["home", "project"]) {
          timings.push({
            run,
            profile,
            format,
            kind,
            ...(await pageTiming(browser, settings, format, kind)),
          });
        }
      }
    }
    console.error(`A/B ${run}/${runs}`);
  }
  writeFileSync(
    join(output, "navegacoes.json"),
    JSON.stringify({ browser: browser.version(), timings }, null, 2),
  );
} finally {
  await browser.close();
}
