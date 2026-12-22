import { chromium } from "@playwright/test";
import { release } from "node:os";

const url = process.env.STUDIO_PERF_URL ?? "http://localhost:3180/";
const repetitions = Number(process.env.STUDIO_PERF_RUNS ?? 5);
if (!Number.isSafeInteger(repetitions) || repetitions < 1)
  throw new Error("Número de rodadas inválido");

const profiles = [
  { name: "Desktop com 3D", width: 1440, height: 900, mobile: false, live: true },
  { name: "Desktop com pôster", width: 1440, height: 900, mobile: false, live: false },
  { name: "Mobile com pôster", width: 390, height: 844, mobile: true, live: false },
];

function installProbe({ blockMethodWebGL }) {
  const data = { lcp: [], shifts: [], inputs: [], longTasks: [], frames: [], glCalls: 0 };
  const probes = [];
  const watch = (type, store, map, options = {}) => {
    if (!PerformanceObserver.supportedEntryTypes.includes(type))
      throw new Error(`API indisponível: ${type}`);
    const read = (entries) => store.push(...entries.map(map));
    const observer = new PerformanceObserver((entries) => read(entries.getEntries()));
    observer.observe({ type, buffered: true, ...options });
    probes.push(() => read(observer.takeRecords()));
  };
  const nodeName = (node) => (node?.id ? `#${node.id}` : (node?.nodeName ?? null));
  watch("largest-contentful-paint", data.lcp, (entry) => ({
    at: entry.startTime,
    node: nodeName(entry.element),
    url: entry.url,
    size: entry.size,
  }));
  watch("layout-shift", data.shifts, (entry) => ({
    at: entry.startTime,
    score: entry.value,
    input: entry.hadRecentInput,
    nodes: entry.sources.map(({ node }) => nodeName(node)),
  }));
  const event = (entry) => ({
    at: entry.startTime,
    duration: entry.duration,
    id: entry.interactionId,
    target: nodeName(entry.target),
  });
  watch("event", data.inputs, event, { durationThreshold: 16 });
  watch("first-input", data.inputs, event);
  watch("longtask", data.longTasks, (entry) => ({ at: entry.startTime, duration: entry.duration }));

  const getContext = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (type, ...options) {
    if (type !== "webgl2" || !this.hasAttribute("data-method-scene")) {
      return Reflect.apply(getContext, this, [type, ...options]);
    }
    if (blockMethodWebGL) return null;
    const context = Reflect.apply(getContext, this, [type, ...options]);
    if (context && data.webglAt === undefined) data.webglAt = performance.now();
    const info = context?.getExtension("WEBGL_debug_renderer_info");
    if (context && info) data.renderer = context.getParameter(info.UNMASKED_RENDERER_WEBGL);
    return context;
  };

  // Registra submissões WebGL no intervalo entre callbacks. O intervalo de rAF mede cadência,
  // enquanto as submissões indicam quais intervalos realmente incluíram desenho da cena.
  const gl = WebGL2RenderingContext.prototype;
  for (const name of [
    "drawArrays",
    "drawElements",
    "drawArraysInstanced",
    "drawElementsInstanced",
  ]) {
    const original = gl[name];
    gl[name] = function (...args) {
      if (this.canvas.hasAttribute("data-method-scene")) data.glCalls++;
      return Reflect.apply(original, this, args);
    };
  }

  let frame;
  window.studioPerf = {
    data,
    startFrames() {
      let previous;
      let draws = data.glCalls;
      const sample = (timestamp) => {
        if (previous !== undefined) {
          data.frames.push({
            at: timestamp,
            ms: timestamp - previous,
            draws: data.glCalls - draws,
          });
        }
        previous = timestamp;
        draws = data.glCalls;
        frame = requestAnimationFrame(sample);
      };
      frame = requestAnimationFrame(sample);
    },
    stopFrames() {
      cancelAnimationFrame(frame);
    },
    flush() {
      probes.forEach((read) => read());
    },
  };
}

const round = (value) => Number(value.toFixed(3));
const quantile = (values, fraction) => {
  if (!values.length) return null;
  const sorted = [...values].sort((a, b) => a - b);
  return round(sorted[Math.max(0, Math.ceil(sorted.length * fraction) - 1)]);
};

function cls(entries) {
  let sum = 0;
  let maximum = 0;
  let first = -Infinity;
  let last = -Infinity;
  for (const { at, score, input } of entries) {
    if (input) continue;
    if (at - last >= 1_000 || at - first >= 5_000) {
      first = at;
      sum = 0;
    }
    last = at;
    sum += score;
    maximum = Math.max(maximum, sum);
  }
  return round(maximum);
}

function inp(entries, interactionCount) {
  const interactions = new Map();
  for (const entry of entries) {
    if (entry.id && entry.duration > (interactions.get(entry.id)?.duration ?? -1)) {
      interactions.set(entry.id, entry);
    }
  }
  const ranked = [...interactions.values()].sort((a, b) => b.duration - a.duration);
  return ranked[Math.floor(interactionCount / 50)] ?? null;
}

function frames(values) {
  return {
    count: values.length,
    p50: quantile(values, 0.5),
    p95: quantile(values, 0.95),
    max: quantile(values, 1),
    over25ms: values.filter((value) => value > 25).length,
  };
}

async function measure(browser, profile, run) {
  const context = await browser.newContext({
    viewport: { width: profile.width, height: profile.height },
    deviceScaleFactor: profile.mobile ? 2 : 1,
    isMobile: profile.mobile,
    hasTouch: profile.mobile,
    reducedMotion: "no-preference",
  });
  try {
    await context.addInitScript(installProbe, {
      blockMethodWebGL: !profile.live && !profile.mobile,
    });
    const page = await context.newPage();
    const cdp = await context.newCDPSession(page);
    await cdp.send("Network.enable");
    await cdp.send("Network.setCacheDisabled", { cacheDisabled: true });
    if (profile.mobile) {
      await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
      await cdp.send("Network.emulateNetworkConditions", {
        offline: false,
        latency: 150,
        downloadThroughput: 200_000,
        uploadThroughput: 93_750,
        connectionType: "cellular4g",
      });
    }

    const consoleErrors = [];
    page.on("pageerror", (error) => consoleErrors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") consoleErrors.push(message.text());
    });
    await page.goto(url, { waitUntil: "load" });
    await page.waitForFunction(() => window.studioPerf.data.lcp.length > 0);
    await page.waitForTimeout(500);
    const initial = await page.evaluate(() => {
      window.studioPerf.flush();
      return { lcp: window.studioPerf.data.lcp.at(-1), until: performance.now() };
    });

    const area = page.locator(".method-scene-area");
    const poster = area.locator("picture img");
    const scroll = async (distance, speed = 600) => {
      if (profile.mobile) {
        await cdp.send("Input.synthesizeScrollGesture", {
          x: profile.width * 0.94,
          y: profile.height * 0.6,
          yDistance: -distance,
          speed,
          preventFling: true,
          gestureSourceType: "touch",
        });
      } else {
        await page.mouse.wheel(0, distance);
      }
    };
    await page.mouse.move(profile.width * 0.94, profile.height * 0.6);
    const approachStart = await page.evaluate(() => performance.now());
    // Aproxima sem entrar na área, permitindo a compilação prevista antes do primeiro quadro visível.
    for (let index = 0; index < 30; index++) {
      const target = (await area.boundingBox()).y - profile.height * 1.45;
      if (target < 35) break;
      if (index === 29) throw new Error(`A rolagem não chegou ao Método em ${profile.name}`);
      await scroll(Math.min(target, 900), 2_400);
      await page.waitForTimeout(100);
    }
    const stop = page.getByRole("button", { name: "Parar animação", exact: true });
    const resume = page.getByRole("button", { name: "Retomar animação", exact: true });
    if (profile.live) await stop.waitFor({ timeout: 10_000 });
    else await poster.evaluate((image) => image.decode());

    const step = 65;
    // A cena sticky só sai do viewport depois que a coluna de etapas passa.
    const sectionBottom = await page
      .locator("#metodo")
      .evaluate((section) => section.getBoundingClientRect().bottom);
    const maxSteps = Math.ceil((sectionBottom + profile.height) / step);
    const methodStart = await page.evaluate(() => {
      window.studioPerf.startFrames();
      return performance.now();
    });
    for (let index = 0; ; index++) {
      const bounds = await area.boundingBox();
      const remaining = bounds.y + bounds.height - profile.height / 3;
      if (remaining < 30) break;
      if (index >= maxSteps)
        throw new Error(`A área do Método não foi percorrida em ${profile.name}`);
      await scroll(Math.min(remaining, step));
      if (!profile.mobile) await page.waitForTimeout(52);
    }
    const methodEnd = await page.evaluate(() => {
      window.studioPerf.stopFrames();
      return performance.now();
    });
    if (profile.live) {
      await stop.click();
      await resume.press("Enter");
      await stop.press("Space");
      await resume.click();
    }
    const controlsEnd = await page.evaluate(() => performance.now());
    // Em todos os perfis, interações reais com o formulário, sem enviar dados.
    const name = page.locator('#contato input[name="name"]');
    if (profile.mobile) await name.tap();
    else await name.click();
    await name.press("A");
    await name.press("Backspace");
    await name.press("Tab");
    await page.waitForTimeout(250);

    const observed = await page.evaluate(() => {
      window.studioPerf.flush();
      const assets = performance.getEntriesByType("resource");
      const poster = assets.find((entry) => entry.name.includes("/images/metodo/volume-"));
      return {
        ...window.studioPerf.data,
        interactionCount: performance.interactionCount,
        poster: poster && { bytes: poster.encodedBodySize, at: poster.startTime },
      };
    });
    if (consoleErrors.length) throw new Error(consoleErrors.join("\n"));
    if (!observed.interactionCount)
      throw new Error(`Nenhuma interação capturada em ${profile.name}`);
    if (profile.live && !observed.frames.some(({ draws }) => draws))
      throw new Error("Nenhum quadro WebGL capturado");
    if (!profile.live && observed.glCalls)
      throw new Error(`WebGL desenhou com fallback em ${profile.name}`);
    return {
      profile: profile.name,
      run,
      initial,
      lcp: observed.lcp.at(-1) ?? initial.lcp,
      cls: cls(observed.shifts),
      clsMethod: cls(observed.shifts.filter(({ at }) => at >= methodStart && at <= methodEnd)),
      shifts: observed.shifts.filter(({ input }) => !input),
      inp: inp(observed.inputs, observed.interactionCount),
      controlsInp: profile.live
        ? inp(
            observed.inputs.filter(({ at }) => at >= methodEnd && at < controlsEnd),
            1,
          )
        : null,
      interactionCount: observed.interactionCount,
      frames: frames(observed.frames.map(({ ms }) => ms)),
      webglFrames: frames(observed.frames.filter(({ draws }) => draws).map(({ ms }) => ms)),
      longTasksDuringMethod: observed.longTasks.filter(
        ({ at }) => at >= methodStart && at <= methodEnd,
      ),
      longTasksDuringApproach: observed.longTasks.filter(
        ({ at }) => at >= approachStart && at < methodStart,
      ),
      webglAt: observed.webglAt ?? null,
      poster: observed.poster ?? null,
      renderer: observed.renderer ?? null,
    };
  } finally {
    await context.close();
  }
}

const browser = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=metal"] });
try {
  const samples = [];
  for (let run = 1; run <= repetitions; run++) {
    for (const profile of profiles) {
      const sample = await measure(browser, profile, run);
      samples.push(sample);
      process.stderr.write(`${profile.name} ${run}/${repetitions}: LCP ${sample.lcp.at} ms\n`);
    }
  }
  console.log(
    JSON.stringify({ url, chromium: browser.version(), osRelease: release(), samples }, null, 2),
  );
} finally {
  await browser.close();
}
