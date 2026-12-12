// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import type { FormEvent } from "react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";

import { axeViolations } from "@/components/fixtures/axe";

import { Button, type ButtonVariant } from "./button";

afterEach(cleanup);

const variants: ButtonVariant[] = ["primary", "secondary", "quiet"];

describe("Button (design-system.md §§4.1, 5.2, 6 e 7)", () => {
  it("renderiza <button> com o type declarado e nome acessível pelo rótulo", () => {
    render(<Button type="submit">Enviar</Button>);
    const button = screen.getByRole("button", { name: "Enviar" });
    expect(button.tagName).toBe("BUTTON");
    expect(button.getAttribute("type")).toBe("submit");
  });

  it("usa primary por padrão", () => {
    render(<Button type="button">Ação</Button>);
    expect(screen.getByRole("button").className).toContain("bg-action-primary");
  });

  it.each(variants)(
    "variante %s: alvo de 48 px, rótulo body.md, radius.sm e anel de foco",
    (variant) => {
      render(
        <Button type="button" variant={variant}>
          Ação
        </Button>,
      );
      const classes = screen.getByRole("button").className.split(" ");
      for (const cls of ["min-h-12", "text-body-md", "rounded-sm", "focus-visible:focus-ring"]) {
        expect(classes).toContain(cls);
      }
      expect(classes).toContain("duration-fast");
      expect(classes).toContain("ease-standard");
    },
  );

  it("variantes: primary com fundo de ação, secondary com borda, quiet sem fundo nem borda", () => {
    render(
      <>
        <Button type="button" variant="primary">
          P
        </Button>
        <Button type="button" variant="secondary">
          S
        </Button>
        <Button type="button" variant="quiet">
          Q
        </Button>
      </>,
    );
    const [primary, secondary, quiet] = screen.getAllByRole("button").map((b) => b.className);
    expect(primary).toContain("hover-fine:bg-surface-inverse");
    expect(secondary).toContain("border-border-strong");
    expect(secondary).toContain("inverse:text-text-inverse");
    expect(quiet).toContain("hover-fine:underline");
    expect(quiet).not.toMatch(/(^| )bg-/);
    expect(quiet).not.toContain("border-default");
  });

  it("teclado: recebe foco por Tab e ativa com Enter e Espaço", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <Button type="button" onClick={onClick}>
        Ação
      </Button>,
    );
    await user.tab();
    expect(document.activeElement).toBe(screen.getByRole("button"));
    await user.keyboard("{Enter}");
    await user.keyboard(" ");
    expect(onClick).toHaveBeenCalledTimes(2);
  });

  it("disabled: atributo nativo, fora da ordem de Tab e sem ativação", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <Button type="button" disabled onClick={onClick}>
        Ação
      </Button>,
    );
    const button = screen.getByRole("button", { name: "Ação" });
    expect((button as HTMLButtonElement).disabled).toBe(true);
    expect(button.className).toContain("disabled:bg-surface-subtle");
    await user.tab();
    expect(document.activeElement).not.toBe(button);
    await user.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("loading: mantém rótulo e foco, expõe aria-disabled e impede ativação e envio duplicado", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    const onSubmit = vi.fn((event: FormEvent) => event.preventDefault());
    render(
      <form onSubmit={onSubmit}>
        <Button type="submit" loading onClick={onClick}>
          Enviar
        </Button>
      </form>,
    );
    const button = screen.getByRole("button", { name: "Enviar" });
    expect(button.getAttribute("aria-disabled")).toBe("true");
    expect((button as HTMLButtonElement).disabled).toBe(false);
    await user.tab();
    expect(document.activeElement).toBe(button);
    await user.keyboard("{Enter}");
    await user.keyboard(" ");
    await user.click(button);
    expect(onClick).not.toHaveBeenCalled();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("sem loading, o submit envia o formulário", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn((event: FormEvent) => event.preventDefault());
    render(
      <form onSubmit={onSubmit}>
        <Button type="submit">Enviar</Button>
      </form>,
    );
    await user.click(screen.getByRole("button"));
    expect(onSubmit).toHaveBeenCalledTimes(1);
  });

  it("axe sem violações em todas as variantes e estados", async () => {
    const { container } = render(
      <>
        {variants.map((variant) => (
          <div key={variant}>
            <Button type="button" variant={variant}>
              Normal
            </Button>
            <Button type="button" variant={variant} disabled>
              Desabilitado
            </Button>
            <Button type="submit" variant={variant} loading>
              Enviando
            </Button>
          </div>
        ))}
      </>,
    );
    expect(await axeViolations(container)).toEqual([]);
  });
});
