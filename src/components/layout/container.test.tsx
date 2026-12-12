// @vitest-environment jsdom
import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { axeViolations } from "@/components/fixtures/axe";

import { Container } from "./container";

afterEach(cleanup);

describe("Container (design-system.md §§4.3, 5.4)", () => {
  it("content por padrão: gutter da página e layout.content-max", () => {
    const { container } = render(<Container>Texto</Container>);
    const classes = (container.firstElementChild as HTMLElement).className.split(" ");
    expect(classes).toEqual(
      expect.arrayContaining(["mx-auto", "w-full", "px-page-gutter", "max-w-content-max"]),
    );
  });

  it("reading: layout.reading-max", () => {
    const { container } = render(<Container width="reading">Texto</Container>);
    const classes = (container.firstElementChild as HTMLElement).className.split(" ");
    expect(classes).toContain("max-w-reading-max");
    expect(classes).not.toContain("max-w-content-max");
  });

  it("é uma <div> sem papel próprio e renderiza os filhos", () => {
    const { container } = render(
      <Container>
        <p>Filho</p>
      </Container>,
    );
    const element = container.firstElementChild as HTMLElement;
    expect(element.tagName).toBe("DIV");
    expect(element.getAttribute("role")).toBeNull();
    expect(element.textContent).toBe("Filho");
  });

  it("axe sem violações", async () => {
    const { container } = render(<Container>Texto</Container>);
    expect(await axeViolations(container)).toEqual([]);
  });
});
