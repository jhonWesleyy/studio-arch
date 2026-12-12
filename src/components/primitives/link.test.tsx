// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ComponentProps } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { axeViolations } from "@/components/fixtures/axe";

import { Link, type LinkAppearance } from "./link";

// next/link real, observado: prova que rotas internas passam por ele (3D06-09; IM07-38).
const nextLink = vi.hoisted(() => ({ calls: [] as string[] }));
vi.mock("next/link", async (importOriginal) => {
  const actual = await importOriginal<typeof import("next/link")>();
  const ActualLink = actual.default;
  return {
    default: (props: ComponentProps<typeof ActualLink>) => {
      nextLink.calls.push(String(props.href));
      return <ActualLink {...props} />;
    },
  };
});

beforeEach(() => {
  nextLink.calls.length = 0;
});
afterEach(cleanup);

describe("Link (design-system.md §§4.1, 5.2; IM07-38)", () => {
  it.each(["/", "/projetos/casa-exemplo", "/#projetos", "/privacidade"])(
    "rota interna %s usa next/link",
    (href) => {
      render(<Link href={href}>Destino</Link>);
      const link = screen.getByRole("link", { name: "Destino" });
      expect(link.getAttribute("href")).toBe(href);
      expect(nextLink.calls).toEqual([href]);
    },
  );

  it.each([
    ["âncora na mesma página", "#contato"],
    ["externo com protocolo", "https://exemplo.com.br"],
    ["externo sem protocolo (//)", "//exemplo.com.br/caminho"],
    ["e-mail", "mailto:contato@exemplo.com.br"],
    ["telefone", "tel:+5511999999999"],
  ])("%s usa <a> simples, sem next/link e sem nova aba", (_, href) => {
    render(<Link href={href}>Destino</Link>);
    const link = screen.getByRole("link", { name: "Destino" });
    expect(link.getAttribute("href")).toBe(href);
    expect(link.getAttribute("target")).toBeNull();
    expect(nextLink.calls).toEqual([]);
  });

  it("inline por padrão: sempre sublinhado, cor de ação e hover com sublinhado mais evidente (TC-05)", () => {
    render(<Link href="#a">Texto</Link>);
    const classes = screen.getByRole("link").className.split(" ");
    for (const cls of [
      "underline",
      "text-action-primary",
      "hover-fine:decoration-emphasis",
      "inverse:text-text-inverse",
      "rounded-xs",
      "focus-visible:focus-ring",
    ]) {
      expect(classes).toContain(cls);
    }
  });

  it("standalone: sem sublinhado em repouso, sublinhado no hover, alvo de 48 px", () => {
    render(
      <Link href="#a" appearance="standalone">
        Texto
      </Link>,
    );
    const classes = screen.getByRole("link").className.split(" ");
    expect(classes).not.toContain("underline");
    expect(classes).toContain("hover-fine:underline");
    expect(classes).toContain("min-h-12");
  });

  it.each([
    ["primary", "bg-action-primary"],
    ["secondary", "border-border-strong"],
  ] as const)("aparência %s reutiliza o estilo de Button", (appearance, expected) => {
    render(
      <Link href="/" appearance={appearance}>
        Ir
      </Link>,
    );
    const classes = screen.getByRole("link").className.split(" ");
    expect(classes).toContain(expected);
    expect(classes).toContain("min-h-12");
    expect(classes).toContain("rounded-sm");
  });

  it("aria-current é repassado", () => {
    render(
      <Link href="/" aria-current="page">
        Início
      </Link>,
    );
    expect(screen.getByRole("link").getAttribute("aria-current")).toBe("page");
  });

  it("teclado: recebe foco por Tab na ordem do documento", async () => {
    const user = userEvent.setup();
    render(
      <>
        <Link href="#um">Um</Link>
        <Link href="/dois">Dois</Link>
      </>,
    );
    await user.tab();
    expect(document.activeElement).toBe(screen.getByRole("link", { name: "Um" }));
    await user.tab();
    expect(document.activeElement).toBe(screen.getByRole("link", { name: "Dois" }));
  });

  it("axe sem violações em todas as aparências", async () => {
    const appearances: LinkAppearance[] = ["inline", "standalone", "primary", "secondary"];
    const { container } = render(
      <p>
        {appearances.map((appearance) => (
          <Link key={appearance} href="#destino" appearance={appearance}>
            {`Link ${appearance}`}
          </Link>
        ))}
      </p>,
    );
    expect(await axeViolations(container)).toEqual([]);
  });
});
