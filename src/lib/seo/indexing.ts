import type { Metadata } from "next";

// Critério de indexação (IM07-02, IM07-05, IM07-55): o site só é indexável com URL definitiva E sem
// conteúdo provisório. Uma decisão alimenta as duas saídas, a meta robots (Metadata API) e o
// cabeçalho X-Robots-Tag (headers() do next.config.ts). No caso indexável nenhuma das duas é
// enviada (o padrão dos buscadores é indexar). O robots.txt nunca bloqueia o rastreamento: com
// Disallow, o buscador não leria o noindex e poderia indexar a URL sem conteúdo.

export type IndexingInput = {
  provisionalUrl: boolean;
  provisionalContent: boolean;
};

export type Indexing = {
  indexable: boolean;
};

export const NOINDEX = "noindex";

export function resolveIndexing({ provisionalUrl, provisionalContent }: IndexingInput): Indexing {
  return { indexable: !provisionalUrl && !provisionalContent };
}

/** Meta robots: "noindex" quando não indexável; nada quando indexável. */
export function robotsMetadata({ indexable }: Indexing): Metadata["robots"] {
  return indexable ? undefined : { index: false };
}

type HeaderRule = {
  source: string;
  headers: Array<{ key: string; value: string }>;
};

/** Regras de headers() do next.config.ts: X-Robots-Tag em todas as rotas, só quando não indexável. */
export function robotsHeaderRules({ indexable }: Indexing): HeaderRule[] {
  return indexable
    ? []
    : [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: NOINDEX }] }];
}
