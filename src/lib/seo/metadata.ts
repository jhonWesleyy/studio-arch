import type { Metadata } from "next";

// Metadados por página (ADR-009; UX §11.3): título, descrição, canônica, OpenGraph e Twitter Cards.
// Caminhos relativos, resolvidos pelo metadataBase do layout (origem validada, IM07-56). Imagem de
// compartilhamento: entra com o conteúdo real (C-15, Incremento 07.4).

export type PageMetadataInput = {
  /** Título completo da aba, já no padrão da UX §11.3. */
  title: string;
  description: string;
  /** Caminho canônico, começando por "/". */
  path: string;
  siteName: string;
};

/** Título no padrão "[título] — [nome]" (UX §11.3). */
export function titleWithSiteName(title: string, siteName: string): string {
  return `${title} — ${siteName}`;
}

export function pageMetadata({ title, description, path, siteName }: PageMetadataInput): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", locale: "pt_BR", siteName, title, description, url: path },
    twitter: { card: "summary", title, description },
  };
}
