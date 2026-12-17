import type { Metadata } from "next";
import type { EditorialImage } from "@/types/content";
import { isShareableImage } from "./images";

// Metadados por página (ADR-009; UX §11.3): título, descrição, canônica, OpenGraph e Twitter Cards.
// Caminhos relativos, resolvidos pelo metadataBase do layout (origem validada, IM07-56).

export type PageMetadataInput = {
  /** Título completo da aba, já no padrão da UX §11.3. */
  title: string;
  description: string;
  /** Caminho canônico, começando por "/". */
  path: string;
  siteName: string;
  image?: EditorialImage;
};

/** Título no padrão "[título] — [nome]" (UX §11.3). */
export function titleWithSiteName(title: string, siteName: string): string {
  return `${title} — ${siteName}`;
}

export function pageMetadata({
  title,
  description,
  path,
  siteName,
  image,
}: PageMetadataInput): Metadata {
  const social = isShareableImage(image)
    ? { url: image.src, width: image.width, height: image.height, alt: image.text.alt }
    : undefined;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "pt_BR",
      siteName,
      title,
      description,
      url: path,
      ...(social && { images: [social] }),
    },
    twitter: social
      ? {
          card: "summary_large_image",
          title,
          description,
          images: [{ url: social.url, alt: social.alt }],
        }
      : { card: "summary", title, description },
  };
}
