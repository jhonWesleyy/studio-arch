// @vitest-environment jsdom
import axe from "axe-core";
import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { office } from "@/content/office";

import { SiteFooter } from "./site-footer";

afterEach(cleanup);

describe("SiteFooter: logo secundária inversa (IM07-60)", () => {
  it("secundária inversa sobre a superfície inversa, com alt = nome do escritório e sem link", () => {
    render(<SiteFooter />);
    const logo = within(screen.getByRole("contentinfo")).getByRole("img", { name: office.name });
    expect(logo.getAttribute("src")).toBe("/brand/studio-arch-secundaria-inverso.svg");
    expect(logo.closest('[data-surface="inverse"]')).not.toBeNull();
    expect(logo.closest("a")).toBeNull();
  });

  it("width/height explícitos e 64 px de altura", () => {
    render(<SiteFooter />);
    const logo = screen.getByRole("img", { name: office.name });
    expect(logo.getAttribute("width")).toBe("242");
    expect(logo.getAttribute("height")).toBe("64");
    expect(logo.className.split(" ")).toEqual(expect.arrayContaining(["h-16", "w-auto"]));
  });

  it("bloco próprio: gap-10 até o texto (área de proteção)", () => {
    render(<SiteFooter />);
    const block = screen.getByRole("img", { name: office.name }).parentElement;
    expect(block?.className.split(" ")).toContain("gap-10");
  });

  it("o nome não aparece mais como texto", () => {
    render(<SiteFooter />);
    expect(screen.queryByText(office.name)).toBeNull();
  });

  it("axe sem violações", async () => {
    const { container } = render(<SiteFooter />);
    // axe-core direto: testes de app/ não importam components/fixtures (boundaries). Contraste
    // desligado no jsdom (sem layout nem cor); medido no Playwright (acessibilidade.spec.ts).
    const results = await axe.run(container, { rules: { "color-contrast": { enabled: false } } });
    expect(results.violations.map((violation) => violation.id)).toEqual([]);
  });
});
