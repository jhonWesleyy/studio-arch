// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";

import { axeViolations } from "@/components/fixtures/axe";

import { SKIP_LINK_TARGET_ID, SkipLink } from "./skip-link";

afterEach(cleanup);

describe("SkipLink (ux-architecture.md §7.4; design-system.md §§5.4 e 17)", () => {
  it("leva a #conteudo com o rótulo padrão", () => {
    render(<SkipLink />);
    const link = screen.getByRole("link", { name: "Pular para o conteúdo" });
    expect(SKIP_LINK_TARGET_ID).toBe("conteudo");
    expect(link.getAttribute("href")).toBe("#conteudo");
  });

  it("oculto até receber foco; com foco, visível na camada z.system", () => {
    render(<SkipLink />);
    const classes = screen.getByRole("link").className.split(" ");
    expect(classes).toContain("sr-only");
    expect(classes).toContain("focus:not-sr-only");
    expect(classes).toContain("focus:z-system");
    expect(classes).toContain("focus:min-h-12");
    expect(classes).toContain("focus-visible:focus-ring");
  });

  it("é o primeiro elemento focável quando vem antes do conteúdo e leva ao destino", async () => {
    const user = userEvent.setup();
    render(
      <>
        <SkipLink />
        <a href="#marca">Marca</a>
        <main id="conteudo" tabIndex={-1}>
          Conteúdo
        </main>
      </>,
    );
    await user.tab();
    const skip = screen.getByRole("link", { name: "Pular para o conteúdo" });
    expect(document.activeElement).toBe(skip);
    await user.keyboard("{Enter}");
    expect(window.location.hash).toBe("#conteudo");
  });

  it("aceita outro rótulo", () => {
    render(<SkipLink>Ir ao conteúdo</SkipLink>);
    expect(screen.getByRole("link", { name: "Ir ao conteúdo" })).toBeTruthy();
  });

  it("axe sem violações", async () => {
    const { container } = render(<SkipLink />);
    expect(await axeViolations(container)).toEqual([]);
  });
});
