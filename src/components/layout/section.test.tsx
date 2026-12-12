// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { axeViolations } from "@/components/fixtures/axe";

import { Section, type SectionSurface } from "./section";

afterEach(cleanup);

const surfaces: [SectionSurface, string, string][] = [
  ["canvas", "bg-surface-canvas", "text-text-primary"],
  ["subtle", "bg-surface-subtle", "text-text-primary"],
  ["inverse", "bg-surface-inverse", "text-text-inverse"],
];

describe("Section (design-system.md §§4.3, 5.4; IM07-34)", () => {
  it.each(surfaces)(
    "superfície %s: fundo, texto, data-surface e layout.section-space",
    (surface, background, text) => {
      const { container } = render(<Section surface={surface}>Texto</Section>);
      const section = container.querySelector("section") as HTMLElement;
      const classes = section.className.split(" ");
      expect(classes).toEqual(expect.arrayContaining([background, text, "py-section-space"]));
      expect(section.dataset.surface).toBe(surface);
    },
  );

  it("canvas por padrão", () => {
    const { container } = render(<Section>Texto</Section>);
    expect(container.querySelector("section")?.dataset.surface).toBe("canvas");
  });

  it("vira região nomeada pelo próprio heading e aceita id de âncora", () => {
    render(
      <Section id="projetos" aria-labelledby="projetos-titulo">
        <h2 id="projetos-titulo">Projetos</h2>
      </Section>,
    );
    const region = screen.getByRole("region", { name: "Projetos" });
    expect(region.id).toBe("projetos");
  });

  it("não cria heading nem nome por conta própria", () => {
    const { container } = render(<Section>Texto</Section>);
    const section = container.querySelector("section") as HTMLElement;
    expect(section.querySelector("h1, h2, h3, h4, h5, h6")).toBeNull();
    expect(section.hasAttribute("aria-labelledby")).toBe(false);
    expect(section.hasAttribute("id")).toBe(false);
  });

  it("axe sem violações nas três superfícies", async () => {
    const { container } = render(
      <>
        {surfaces.map(([surface]) => (
          <Section key={surface} surface={surface} aria-labelledby={`t-${surface}`}>
            <h2 id={`t-${surface}`}>{surface}</h2>
          </Section>
        ))}
      </>,
    );
    expect(await axeViolations(container)).toEqual([]);
  });
});
