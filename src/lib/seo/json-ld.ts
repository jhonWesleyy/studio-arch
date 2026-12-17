import type { EditorialImage } from "@/types/content";
import { isShareableImage } from "./images";

// Dados estruturados (ADR-009; UX04-14; IM07-57), vocabulário schema.org V30.1: Organization e
// WebSite na principal; CreativeWork e BreadcrumbList (ListItem) nas páginas de projeto.

const SCHEMA_CONTEXT = "https://schema.org";

type JsonLdNode = { "@type": string; "@id"?: string; [key: string]: unknown };

export type JsonLdGraph = { "@context": typeof SCHEMA_CONTEXT; "@graph": JsonLdNode[] };

// Escape para o conteúdo de <script type="application/ld+json">: "<" vira <, como no guia de
// JSON-LD do Next.js 16.5.1 (node_modules/next/dist/docs/app/guides/json-ld.md), o que impede que
// "</script>" ou "<!--" no conteúdo fechem a tag. Também ">", "&" e os separadores U+2028 e U+2029.
// Os escapes \uXXXX são JSON válido: JSON.parse devolve o texto original.
const ESCAPES: Record<string, string> = {
  "<": "\\u003c",
  ">": "\\u003e",
  "&": "\\u0026",
  "\u2028": "\\u2028",
  "\u2029": "\\u2029",
};

export function serializeJsonLd(data: JsonLdGraph): string {
  return JSON.stringify(data).replace(/[<>&\u2028\u2029]/g, (char) => ESCAPES[char] ?? char);
}

export function jsonLdGraph(...nodes: JsonLdNode[]): JsonLdGraph {
  return { "@context": SCHEMA_CONTEXT, "@graph": nodes };
}

/** Identificador estável da organização, para os outros nós referirem por "@id". */
export function organizationId(siteUrl: string): string {
  return `${siteUrl}/#organizacao`;
}

export function organizationNode({ siteUrl, name }: { siteUrl: string; name: string }): JsonLdNode {
  return { "@type": "Organization", "@id": organizationId(siteUrl), name, url: `${siteUrl}/` };
}

export function webSiteNode({ siteUrl, name }: { siteUrl: string; name: string }): JsonLdNode {
  return {
    "@type": "WebSite",
    "@id": `${siteUrl}/#site`,
    name,
    url: `${siteUrl}/`,
    inLanguage: "pt-BR",
    publisher: { "@id": organizationId(siteUrl) },
  };
}

export function creativeWorkNode({
  siteUrl,
  path,
  name,
  abstract,
  images = [],
}: {
  siteUrl: string;
  path: string;
  name: string;
  abstract: string;
  images?: readonly EditorialImage[];
}): JsonLdNode {
  const url = `${siteUrl}${path}`;
  const urls = new Set(
    images.filter(isShareableImage).map((image) => new URL(image.src, siteUrl).href),
  );
  return {
    "@type": "CreativeWork",
    "@id": `${url}#projeto`,
    name,
    abstract,
    genre: "Projeto conceitual de arquitetura",
    ...(urls.size > 0 && { image: [...urls] }),
    url,
    inLanguage: "pt-BR",
    creator: { "@id": organizationId(siteUrl) },
  };
}

export function breadcrumbNode(items: Array<{ name: string; url: string }>): JsonLdNode {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
