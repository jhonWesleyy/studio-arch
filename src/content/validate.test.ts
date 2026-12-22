import { describe, expect, it } from "vitest";
import type { ContentImage, Office, Project } from "../types/content";
import { office } from "./office";
import { projects } from "./projects";
import { validateContent } from "./validate";

const image: ContentImage = {
  src: "/images/teste.webp",
  width: 1200,
  height: 630,
  text: { alt: "Pátio de entrada", credit: "Crédito de teste" },
  creditRequired: true,
  origin: "render",
  provisorio: false,
  decorative: false,
};
const site: Office = {
  ...office,
  imageUsage: "public" as const,
  author: "Teste",
  creditUrl: "https://example.org/repo",
  contact: "https://www.linkedin.com/in/teste",
  privacy: { description: "Política", body: "Texto" },
  demonstration: "Teste",
  provisorio: false,
  model: image,
  hero: image,
  sharingImage: image,
};
const selection: Project[] = projects.map((p) => ({
  ...p,
  cover: image,
  gallery: [1, 2, 3].map((n): ContentImage => ({ ...image, src: `/images/${n}.webp` })),
  sharingImage: image,
}));
const inspect = (src: string) => ({ width: 1200, height: 630, bytes: 1000, digest: src });

describe("publicação IM07-82", () => {
  it("aceita seleção liberada com quatro vistas distintas", () => {
    expect(validateContent(site, selection, inspect)).toEqual([]);
  });
  it("rejeita arquivo ausente e caminho fora do acervo", () => {
    expect(validateContent(site, selection, () => undefined)).toContain(
      "Hero — arquivo ausente ou ilegível",
    );
    expect(
      validateContent(
        { ...site, hero: { ...image, src: "/images/../a.webp" } },
        selection,
        inspect,
      ),
    ).toEqual(["Hero — caminho inválido"]);
  });
  it("exige imagem real no Hero e nas capas", () => {
    const reserve = {
      width: 3,
      height: 2,
      text: { marker: "Pendente" },
      provisorio: true,
    } as const;
    const errors = validateContent(
      { ...site, hero: reserve },
      selection.map((p) => ({ ...p, cover: reserve })),
      inspect,
    );
    expect(errors).toContain("Hero — imagem obrigatória ausente");
    expect(errors.filter((e) => e.includes("capa — imagem obrigatória"))).toHaveLength(4);
  });
  it("identifica cópias com caminhos diferentes pelo conteúdo", () => {
    expect(validateContent(site, selection, () => inspect("igual"))).toHaveLength(4);
  });
  it("confere dimensões contra o arquivo e orçamento por uso", () => {
    expect(
      validateContent({ ...site, model: { ...image, height: 1 } }, selection, inspect),
    ).toEqual(["Estúdio — dimensões inválidas"]);
    expect(
      validateContent(site, selection, (src) => ({ ...inspect(src), bytes: 300001 })),
    ).toHaveLength(5);
  });
  it("confere origem, crédito e alternativa por função", () => {
    const broken = { ...image, origin: "", text: { alt: " " } } as unknown as ContentImage;
    expect(validateContent({ ...site, hero: broken }, selection, inspect)).toEqual([
      "Hero — origem inválida",
      "Hero — crédito obrigatório",
      "Hero — alternativa textual inválida",
    ]);
    const decorative = { ...image, decorative: true, text: { alt: "", credit: "Teste" } } as const;
    expect(
      validateContent({ ...site, model: decorative, sharingImage: decorative }, selection, inspect),
    ).toEqual(["Social principal e privacidade — alternativa textual inválida"]);
  });
  it("não confunde a aprovação editorial com publicação", () => {
    expect(
      validateContent({ ...site, model: { ...image, provisorio: true } }, selection, inspect),
    ).toEqual(["Estúdio — publicação pendente"]);
    const previewErrors = validateContent(office, selection, inspect);
    expect(previewErrors).not.toContain("LinkedIn pendente");
    expect(previewErrors).toContain("privacidade pendente");
  });
  it("exige recorte próprio para cada destino", () => {
    const missing = structuredClone(site);
    delete missing.sharingImage;
    const studies = structuredClone(selection);
    for (const p of studies) delete p.sharingImage;
    expect(validateContent(missing, studies, inspect)).toHaveLength(5);
  });
});
