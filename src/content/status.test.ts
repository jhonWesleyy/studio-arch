import { describe, expect, it } from "vitest";
import type { ContentImage, Project } from "@/types/content";
import { office } from "./office";
import { projects } from "./projects";
import { containsProvisionalContent } from "./status";

const site = { ...office, provisorio: false };
const approved = {
  src: "/images/capa.jpg",
  width: 900,
  height: 600,
  origin: "generated",
  decorative: false,
  text: { alt: "Pátio aberto ao jardim" },
  provisorio: false,
} satisfies ContentImage;
const provisional = { ...approved, provisorio: true };
const project: Project = {
  title: "Estudo",
  summary: "Projeto conceitual",
  slug: "estudo",
  order: 1,
  cover: approved,
  gallery: [],
  provisorio: false,
};

describe("estado do conteúdo visual (IM07-81)", () => {
  it("a aprovação conceitual não exige um recorte social separado", () => {
    expect(containsProvisionalContent(site, [project])).toBe(false);
    expect(containsProvisionalContent({ ...site, sharingImage: approved }, [project])).toBe(false);
  });

  it("cada imagem provisória bloqueia a indexação independentemente do projeto", () => {
    expect(containsProvisionalContent(site, [{ ...project, cover: provisional }])).toBe(true);
    expect(
      containsProvisionalContent(site, [{ ...project, gallery: [approved, provisional] }]),
    ).toBe(true);
    expect(containsProvisionalContent(site, [{ ...project, sharingImage: provisional }])).toBe(
      true,
    );
    expect(containsProvisionalContent({ ...site, sharingImage: provisional }, [project])).toBe(
      true,
    );
  });

  it("mesmo com os textos aprovados, as reservas dos dois projetos ainda bloqueiam", () => {
    expect(projects).toHaveLength(2);
    for (const item of projects) {
      expect(containsProvisionalContent(site, [{ ...item, provisorio: false }])).toBe(true);
      for (const image of [item.cover, ...item.gallery]) {
        expect(image).not.toHaveProperty("src");
        expect(image.provisorio).toBe(true);
      }
    }
  });
});
