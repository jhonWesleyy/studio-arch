// @vitest-environment jsdom
import axe from "axe-core";
import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { office } from "@/content/office";

import { SiteHeader } from "./site-header";

// O "Menu" lê breakpoint.md do CSS carregado e usa matchMedia, que o jsdom não tem; ele é coberto
// pelos testes de ponta a ponta (menu.spec.ts). Aqui só a logo importa.
vi.mock("./mobile-menu", () => ({ MobileMenu: () => null }));

afterEach(cleanup);

describe("SiteHeader: logo principal (IM07-60; IM07-49)", () => {
  it("logo principal com alt = nome do escritório, dentro do link para a página inicial", () => {
    render(<SiteHeader />);
    const link = screen.getByRole("link", { name: office.name });
    expect(link.getAttribute("href")).toBe("/");
    const logo = within(link).getByRole("img", { name: office.name });
    expect(logo.getAttribute("src")).toBe("/brand/studio-arch-principal.svg");
  });

  it("width/height explícitos (sem deslocamento de layout), 24 px abaixo de sm e 32 px a partir dele", () => {
    render(<SiteHeader />);
    const logo = screen.getByRole("img", { name: office.name });
    expect(logo.getAttribute("width")).toBe("216");
    expect(logo.getAttribute("height")).toBe("32");
    expect(logo.getAttribute("loading")).toBe("eager");
    expect(logo.className.split(" ")).toEqual(expect.arrayContaining(["h-6", "w-auto", "sm:h-8"]));
  });

  it("o nome não aparece mais como texto; altura h-20 mantida", () => {
    const { container } = render(<SiteHeader />);
    expect(within(container).queryByText(office.name)).toBeNull();
    expect(container.querySelector(".h-20")).not.toBeNull();
  });

  it("axe sem violações", async () => {
    const { container } = render(<SiteHeader />);
    // axe-core direto: testes de app/ não importam components/fixtures (boundaries). Contraste
    // desligado no jsdom (sem layout nem cor); medido no Playwright (acessibilidade.spec.ts).
    const results = await axe.run(container, { rules: { "color-contrast": { enabled: false } } });
    expect(results.violations.map((violation) => violation.id)).toEqual([]);
  });
});
