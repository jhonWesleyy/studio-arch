// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { axeViolations } from "@/components/fixtures/axe";
import type { ContentImage } from "@/types/content";
import { ArchitecturalImage } from "./architectural-image";

afterEach(cleanup);

const image = {
  src: "/images/exemplo.jpg",
  origin: "render",
  width: 1200,
  height: 800,
  decorative: false,
  provisorio: false,
  text: { alt: "Sala de madeira com luz lateral" },
} satisfies ContentImage;

describe("ArchitecturalImage (IM07-72 a IM07-79)", () => {
  it("reserva a proporção e exibe o marcador sem pedir um arquivo inexistente", async () => {
    const marker = "[CONTEÚDO: capa]";
    const { container } = render(
      <ArchitecturalImage
        image={{ provisorio: true, width: 3, height: 2, text: { marker } }}
        composition="full"
        preload
      />,
    );
    expect(screen.getByText(marker).style.aspectRatio).toBe("3 / 2");
    expect(container.querySelector("img")).toBeNull();
    expect(await axeViolations(container)).toEqual([]);
  });

  it("usa dimensões e descrição da imagem e fornece variantes responsivas", async () => {
    const { container } = render(<ArchitecturalImage image={image} composition="half" />);
    const img = screen.getByRole("img", { name: image.text.alt });
    expect(img.getAttribute("width")).toBe("1200");
    expect(img.getAttribute("height")).toBe("800");
    expect(img.getAttribute("loading")).toBe("lazy");
    expect(img.getAttribute("srcset")).toContain("/_next/image?");
    expect(img.getAttribute("sizes")).toContain("min-width:");
    expect(await axeViolations(container)).toEqual([]);
  });

  it("não combina preload com lazy, e não descreve imagens decorativas", () => {
    const { container } = render(
      <ArchitecturalImage
        image={{ ...image, decorative: true, text: { alt: "" } }}
        composition="full"
        preload
      />,
    );
    const img = container.querySelector("img");
    expect(img?.getAttribute("alt")).toBe("");
    expect(img?.hasAttribute("loading")).toBe(false);
  });
});
