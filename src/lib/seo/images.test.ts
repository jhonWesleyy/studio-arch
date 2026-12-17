import { describe, expect, it } from "vitest";
import type { ContentImage, EditorialImage } from "@/types/content";
import { creativeWorkNode } from "./json-ld";
import { pageMetadata } from "./metadata";

const image = {
  src: "/images/capa.jpg",
  width: 1200,
  height: 630,
  origin: "render",
  provisorio: false,
  decorative: false,
  text: { alt: "Pátio iluminado por claraboia" },
} satisfies ContentImage;
const page = {
  title: "Projeto",
  description: "Estudo",
  path: "/projetos/a",
  siteName: "Studio Arch",
};
const work = {
  siteUrl: "https://studio-arch.invalid",
  path: page.path,
  name: page.title,
  abstract: page.description,
};
const excluded: EditorialImage[] = [
  { provisorio: true, width: 3, height: 2, text: { marker: "[CONTEÚDO: capa]" } },
  { ...image, provisorio: true },
  { ...image, decorative: true, text: { alt: "" } },
  { ...image, text: { alt: " " } },
  { ...image, width: 0 },
];

describe("imagens sociais e estruturadas (IM07-80)", () => {
  it("inclui imagem informativa aprovada no OpenGraph e no cartão grande", () => {
    const metadata = pageMetadata({ ...page, image });
    const social = { url: image.src, alt: image.text.alt };
    expect(metadata.openGraph).toMatchObject({ images: [{ ...social, width: 1200, height: 630 }] });
    expect(metadata.twitter).toMatchObject({ card: "summary_large_image", images: [social] });
  });

  it("omite imagens pendentes, provisórias, decorativas ou inválidas", () => {
    for (const candidate of excluded) {
      expect(pageMetadata({ ...page, image: candidate })).toEqual(pageMetadata(page));
    }
    expect(creativeWorkNode({ ...work, images: excluded })).not.toHaveProperty("image");
  });

  it("preserva a ordem da obra conceitual com URLs absolutas e sem duplicatas", () => {
    expect(
      creativeWorkNode({
        ...work,
        images: [image, ...excluded, { ...image, src: "/images/sala.jpg" }, image],
      }),
    ).toMatchObject({
      genre: "Projeto conceitual de arquitetura",
      image: [work.siteUrl + "/images/capa.jpg", work.siteUrl + "/images/sala.jpg"],
    });
  });
});
