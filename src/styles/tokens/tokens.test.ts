import { describe, expect, it } from "vitest";

import { createResolver, readDeclarations, readTokenFile } from "./fixtures/css-tokens";

// Verifica o CSS contra design-tokens.md 1.3 (com TC-01, TC-02, TC-04 e TC-05) e as regras do ADR-015.
// Os valores abaixo são o oráculo do teste, transcritos do entregável; não são usados em runtime.

const expected: Record<string, string> = {
  // §5.2
  "--color-surface-canvas": "#f7f6f2",
  "--color-surface-raised": "#ffffff",
  "--color-surface-subtle": "#eeece6",
  "--color-surface-inverse": "#22221f",
  "--color-text-primary": "#22221f",
  "--color-text-secondary": "#6b6962",
  "--color-text-inverse": "#f7f6f2",
  "--color-border-subtle": "#d9d6ce",
  "--color-border-strong": "#6b6962",
  "--color-action-primary": "#70503d",
  "--color-action-secondary": "#46564a",
  "--color-focus-ring": "#70503d",
  "--color-focus-ring-inverse": "#f7f6f2",
  "--color-status-success": "#365b45",
  "--color-status-warning": "#79521f",
  "--color-status-danger": "#8c3d34",
  // §6.1 (fonte web e substituta ajustada vêm de next/font em fonts.ts; TC-04)
  "--font-display": "var(--primitive-font-source-serif-4), Georgia, serif",
  "--font-sans": "var(--primitive-font-source-sans-3), Arial, Helvetica, sans-serif",
  "--font-mono": "ui-monospace, monospace",
  // §6.2
  "--text-display-xl": "clamp(3.5rem, 8vw, 7rem)",
  "--text-display-xl--line-height": "0.98",
  "--text-display-xl--font-weight": "400",
  "--text-display-lg": "clamp(3rem, 6vw, 5.5rem)",
  "--text-display-lg--line-height": "1.02",
  "--text-display-lg--font-weight": "400",
  "--text-heading-xl": "clamp(2.25rem, 4vw, 4rem)",
  "--text-heading-xl--line-height": "1.08",
  "--text-heading-xl--font-weight": "400",
  "--text-heading-lg": "clamp(1.75rem, 3vw, 2.75rem)",
  "--text-heading-lg--line-height": "1.12",
  "--text-heading-lg--font-weight": "400",
  "--text-heading-md": "1.5rem",
  "--text-heading-md--line-height": "1.2",
  "--text-heading-md--font-weight": "500",
  "--text-body-lg": "1.25rem",
  "--text-body-lg--line-height": "1.55",
  "--text-body-lg--font-weight": "400",
  "--text-body-md": "1rem",
  "--text-body-md--line-height": "1.6",
  "--text-body-md--font-weight": "400",
  "--text-body-sm": "0.875rem",
  "--text-body-sm--line-height": "1.5",
  "--text-body-sm--font-weight": "400",
  "--text-label-md": "0.8125rem",
  "--text-label-md--line-height": "1.3",
  "--text-label-md--font-weight": "600",
  // §7.1 (IM07-23)
  "--spacing-0": "0",
  "--spacing-1": "0.25rem",
  "--spacing-2": "0.5rem",
  "--spacing-3": "0.75rem",
  "--spacing-4": "1rem",
  "--spacing-5": "1.25rem",
  "--spacing-6": "1.5rem",
  "--spacing-8": "2rem",
  "--spacing-10": "2.5rem",
  "--spacing-12": "3rem",
  "--spacing-16": "4rem",
  "--spacing-20": "5rem",
  "--spacing-24": "6rem",
  "--spacing-32": "8rem",
  // §7.2
  "--spacing-page-gutter": "clamp(1.25rem, 5vw, 5rem)",
  "--container-content-max": "90rem",
  "--container-reading-max": "42rem",
  "--spacing-section-space": "clamp(5rem, 12vw, 12rem)",
  "--layout-grid-columns-mobile": "4",
  "--layout-grid-columns-tablet": "8",
  "--layout-grid-columns-desktop": "12",
  "--spacing-grid-gap": "clamp(1rem, 2vw, 2rem)",
  // §8.1
  "--radius-none": "0",
  "--radius-xs": "0.125rem",
  "--radius-sm": "0.25rem",
  "--radius-md": "0.5rem",
  "--radius-full": "9999px",
  // §8.2
  "--shadow-none": "none",
  "--shadow-subtle": "0 1px 2px rgb(34 34 31 / 8%)",
  "--shadow-overlay": "0 12px 32px rgb(34 34 31 / 16%)",
  // §8.3 (TC-02)
  "--border-width-default": "1px",
  "--focus-ring-width": "2px",
  "--focus-ring-offset": "2px",
  // §16 (TC-05)
  "--text-decoration-thickness-emphasis": "2px",
  // §9
  "--z-index-base": "0",
  "--z-index-content": "1",
  "--z-index-sticky": "10",
  "--z-index-header": "20",
  "--z-index-menu": "30",
  "--z-index-scrim": "40",
  "--z-index-dialog": "50",
  "--z-index-toast": "60",
  "--z-index-system": "100",
  // §10
  "--breakpoint-sm": "40rem",
  "--breakpoint-md": "48rem",
  "--breakpoint-lg": "64rem",
  "--breakpoint-xl": "80rem",
  "--breakpoint-2xl": "96rem",
  // §11.1
  "--transition-duration-instant": "100ms",
  "--transition-duration-fast": "180ms",
  "--transition-duration-normal": "320ms",
  "--transition-duration-slow": "600ms",
  "--transition-duration-narrative": "900ms",
  "--ease-standard": "cubic-bezier(0.2, 0, 0, 1)",
  "--ease-enter": "cubic-bezier(0.16, 1, 0.3, 1)",
  "--ease-exit": "cubic-bezier(0.4, 0, 1, 1)",
  "--motion-distance-subtle": "0.5rem",
};

const primitive = readDeclarations("primitive.css");
const semantic = readDeclarations("semantic.css");
const all = [...primitive, ...semantic];
const { resolveName } = createResolver(all);

const isPrimitive = (name: string) => name.startsWith("--primitive-");
const semanticNames = [
  ...semantic.filter((d) => d.block !== "reduced-motion").map((d) => d.name),
  ...primitive.filter((d) => d.block === "theme" && d.name !== "--*").map((d) => d.name),
];

describe("tokens: valores de design-tokens.md 1.3", () => {
  it("todo semântico do CSS está no oráculo e vice-versa", () => {
    expect([...semanticNames].sort()).toEqual(Object.keys(expected).sort());
  });

  it.each(Object.entries(expected))("%s resolve para %s", (name, value) => {
    expect(resolveName(name).toLowerCase()).toBe(value.toLowerCase());
  });
});

describe("tokens: níveis (ADR-015; IM07-22, IM07-24, IM07-25)", () => {
  it("o primeiro @theme zera o tema padrão do Tailwind", () => {
    expect(primitive[0]).toMatchObject({ block: "theme", name: "--*", value: "initial" });
  });

  it("primitivos só no :root de primitive.css, sempre com valor literal", () => {
    for (const d of primitive.filter((d) => d.block === "root")) {
      expect(isPrimitive(d.name), d.name).toBe(true);
      expect(d.value, d.name).not.toContain("var(");
    }
    expect(semantic.filter((d) => isPrimitive(d.name))).toEqual([]);
  });

  it("o @theme de primitive.css tem só o reset e os breakpoints (exceção IM07-24)", () => {
    const names = primitive.filter((d) => d.block === "theme").map((d) => d.name);
    expect(names.every((name) => name === "--*" || name.startsWith("--breakpoint-"))).toBe(true);
  });

  it("semânticos só referenciam primitivos, sem literais", () => {
    const onlyPrimitiveRefs = /^var\(--primitive-[a-z0-9-]+\)(, var\(--primitive-[a-z0-9-]+\))*$/;
    for (const d of semantic) {
      expect(d.value, d.name).toMatch(onlyPrimitiveRefs);
    }
  });

  it("toda referência existe; as fontes web são definidas por next/font em fonts.ts", () => {
    const declared = new Set(primitive.map((d) => d.name));
    const fontsModule = readTokenFile("fonts.ts");
    for (const d of semantic) {
      for (const [, ref] of d.value.matchAll(/var\((--[\w-]+)\)/g)) {
        const known = declared.has(ref ?? "") || fontsModule.includes(`variable: "${ref}"`);
        expect(known, `${d.name} → ${ref}`).toBe(true);
      }
    }
  });

  it("nenhum primitivo órfão, exceto os aprovados sem semântico", () => {
    // §5.1 aprova neutral.400 e neutral.800, mas nenhum semântico da §5.2 aponta para eles.
    const approvedWithoutSemantic = [
      "--primitive-color-neutral-400",
      "--primitive-color-neutral-800",
    ];
    const used = semantic.map((d) => d.value).join(" ");
    for (const name of approvedWithoutSemantic) expect(used).not.toContain(`var(${name})`);
    const candidates = primitive.filter(
      (d) => d.block === "root" && !approvedWithoutSemantic.includes(d.name),
    );
    for (const d of candidates) {
      expect(used, d.name).toContain(`var(${d.name})`);
    }
  });

  it("sem component.css: nenhum token de componente aprovado (IM07-30)", () => {
    expect(() => readTokenFile("component.css")).toThrow();
  });
});

describe("tokens: reduced motion (§11.2; IM07-29)", () => {
  const reduced = semantic.filter((d) => d.block === "reduced-motion");

  it("todas as durações vão a 0ms e o deslocamento a 0", () => {
    const durations = Object.keys(expected).filter((n) => n.startsWith("--transition-duration-"));
    const overridden = Object.fromEntries(reduced.map((d) => [d.name, d.value]));
    expect(Object.keys(overridden).sort()).toEqual(
      [...durations, "--motion-distance-subtle"].sort(),
    );
    const { resolve } = createResolver(all);
    for (const name of durations) expect(resolve(overridden[name] ?? "")).toBe("0ms");
    expect(resolve(overridden["--motion-distance-subtle"] ?? "")).toBe("0");
  });
});
