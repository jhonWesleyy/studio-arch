import { describe, expect, it } from "vitest";
import type { ContentImage, Project } from "@/types/content";
import { office } from "./office";
import { projects } from "./projects";
import { containsProvisionalContent } from "./status";

const approved = {
  src: "/images/capa.jpg",
  width: 900,
  height: 600,
  origin: "generated",
  decorative: false,
  text: { alt: "Pátio aberto ao jardim" },
  provisorio: false,
} satisfies ContentImage;
const site = {
  ...office,
  author: "Teste",
  contact: "https://www.linkedin.com/in/teste",
  creditUrl: "https://example.org/repo",
  privacy: { body: "Texto", description: "Política" },
  demonstration: "Teste",
  hero: approved,
  model: approved,
  sharingImage: approved,
  provisorio: false,
};
const provisional = { ...approved, provisorio: true };
const project: Project = {
  ...projects[0]!,
  sharingImage: approved,
  title: "Estudo",
  summary: "Projeto conceitual",
  slug: "estudo",
  order: 1,
  cover: approved,
  gallery: [],
  provisorio: false,
};

describe("estado do conteúdo visual (IM07-81)", () => {
  it("conteúdo autorizado permite indexação", () => {
    expect(containsProvisionalContent(site, [project])).toBe(false);
    expect(containsProvisionalContent({ ...site, author: "[Nome]" }, [project])).toBe(true);
    const missing: Project = { ...project };
    delete missing.sharingImage;
    expect(containsProvisionalContent(site, [missing])).toBe(true);
  });

  it("cada imagem provisória bloqueia a indexação independentemente do projeto", () => {
    for (const key of ["hero", "model"]) {
      expect(containsProvisionalContent({ ...site, [key]: provisional }, [project])).toBe(true);
    }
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

  it("mesmo com os textos aprovados, as vistas dos quatro projetos ainda bloqueiam", () => {
    expect(projects).toHaveLength(4);
    for (const item of projects) {
      expect(containsProvisionalContent(site, [{ ...item, provisorio: false }])).toBe(true);
      for (const image of [item.cover, ...item.gallery]) {
        expect(image).toHaveProperty("src");
        expect(image.provisorio).toBe(true);
      }
    }
  });
});
